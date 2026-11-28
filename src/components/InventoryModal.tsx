import React, { useEffect, useState } from 'react';
import {
  ARMOR_DEFINITIONS,
  ARMOR_ORDER,
  BOSS_ASH_DEFINITIONS,
  BOSS_ASH_ORDER,
  CONSUMABLE_DEFINITIONS,
  CONSUMABLE_ORDER,
  HERB_DEFINITIONS,
  HERB_ORDER,
  RECIPE_DEFINITIONS,
  RECIPE_ORDER,
  SPELL_DEFINITIONS,
  SPELL_ORDER,
  STAT_DEFINITIONS,
  STAT_ORDER,
  UPGRADE_MATERIAL_DEFINITIONS,
  UPGRADE_MATERIAL_ORDER,
  WEAPON_DEFINITIONS,
  WEAPON_ORDER,
} from '../game/constants';
import {
  canEquipArmor,
  getArmorStats,
  getItemUpgradeLevel,
  isArmorOverencumbered,
} from '../game/rules';
import {
  ArmorId,
  BossAshId,
  InspectItemId,
  InventoryState,
  InventoryTab,
  SpellId,
  UpgradeMaterialId,
  WeaponId,
} from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

interface InventoryModalProps {
  inventory: InventoryState;
  onEquipWeapon: (weaponId: WeaponId) => boolean;
  onEquipArmor: (armorId: ArmorId) => boolean;
  onEquipSpell: (spellId: SpellId) => boolean;
  onConsumeBossAsh: (ashId: BossAshId) => boolean;
  onClose: () => void;
}

const TABS: { id: InventoryTab; label: string }[] = [
  { id: 'binh_dao', label: 'Binh Đao' },
  { id: 'giap_tru', label: 'Giáp Trụ' },
  { id: 'phep_thuat', label: 'Phép Thuật' },
  { id: 'vien_chien', label: 'Viễn Chiến' },
  { id: 'duoc_lieu', label: 'Dược Liệu' },
  { id: 'vat_pham', label: 'Vật Phẩm Quan Trọng' },
];

interface ItemInspectMeta {
  title: string;
  category: string;
  lore: string;
  accentClass: string;
}

function isBossAshItem(id: InspectItemId): id is BossAshId {
  return id === 'tan_tro_manh_ba' || id === 'tan_tro_huyet_ma' || id === 'tan_tro_nguu_ma';
}

function getInspectMeta(itemId: InspectItemId, inventory: InventoryState): ItemInspectMeta {
  switch (itemId) {
    case 'huyet_linh_dao':
    case 'muoi_dong_vong_tinh':
    case 'huyet_nha_dao':
    case 'song_phu_loi_nguc': {
      const wdef = WEAPON_DEFINITIONS[itemId];
      const wLv = getItemUpgradeLevel(inventory, itemId);
      const isEquipped = (inventory.equippedWeapon ?? 'huyet_linh_dao') === itemId;
      return {
        title: `${wdef.name}${wLv > 0 ? ` +${wLv}` : ''}`,
        category: `${wdef.weaponClass}${isEquipped ? ' · Đang Trang Bị' : ' · Đã Sở Hữu'}`,
        lore: wdef.lore,
        accentClass:
          itemId === 'muoi_dong_vong_tinh'
            ? 'text-[#72f2c8]'
            : itemId === 'song_phu_loi_nguc'
              ? 'text-[#d8b4fe]'
              : itemId === 'huyet_nha_dao'
                ? 'text-[#ff7866]'
                : 'text-[#ff8f8f]',
      };
    }
    case 'chien_bao_lam_son': {
      const def = ARMOR_DEFINITIONS.chien_bao_lam_son;
      const isEquipped = inventory.equippedArmor === 'chien_bao_lam_son';
      const aLv = getItemUpgradeLevel(inventory, 'chien_bao_lam_son');
      return {
        title: `${def.name}${aLv > 0 ? ` +${aLv}` : ''}`,
        category: `${def.weightClass}${isEquipped ? ' · Đang Mặc' : ''}`,
        lore: def.lore,
        accentClass: 'text-[#f2dfc2]',
      };
    }
    case 'giap_sat_tran_nam': {
      const def = ARMOR_DEFINITIONS.giap_sat_tran_nam;
      const owned = inventory.ownedArmors.includes('giap_sat_tran_nam');
      const isEquipped = inventory.equippedArmor === 'giap_sat_tran_nam';
      const aLv = owned ? getItemUpgradeLevel(inventory, 'giap_sat_tran_nam') : 0;
      const overencumbered = isArmorOverencumbered('giap_sat_tran_nam', inventory.attributes.endurance);
      return {
        title: `${def.name}${aLv > 0 ? ` +${aLv}` : ''}`,
        category: `${def.weightClass}${isEquipped ? (overencumbered ? ' · Đang Mặc (Quá Tải)' : ' · Đang Mặc') : owned ? ' · Đã Sở Hữu' : ' · Cất Giấu Nơi Vực Sâu'}`,
        lore: def.lore,
        accentClass: 'text-[#b8d4f2]',
      };
    }
    case 'binh_ho_lo': {
      const steepedNames =
        inventory.steepedHerbs.length > 0
          ? inventory.steepedHerbs.map((h) => HERB_DEFINITIONS[h].name).join(' · ')
          : 'Rượu Thuần';
      return {
        title: 'Bình Hồ Lô Chấp Niệm',
        category: `Pháp Bảo Luyện Tửu · Phím [R] · ${steepedNames}`,
        lore: 'Quả bầu cổ khắc ấn chú Âm Ti, ủ thứ rượu nồng chưng từ sương lạnh biên ải và tro hương trầm. Một ngụm rượu đủ giữ lại chút hơi ấm nhân gian giữa cõi U Minh, và hương rượu lại đầy mỗi khi dâng nhang trước Lư Hương.',
        accentClass: 'text-[#f5c762]',
      };
    }
    case 'bi_ngan':
    case 'bun_lanh':
    case 'tro_tan':
    case 'mat_dang':
    case 'hoa_u_lan': {
      const def = HERB_DEFINITIONS[itemId];
      const count = inventory.herbs[itemId] ?? 0;
      const steeped = inventory.steepedHerbs.includes(itemId);
      return {
        title: def.name,
        category: `Dược Liệu Âm Ti · Sở hữu: x${count}${steeped ? ' (Đang ngâm)' : ''}`,
        lore: def.description,
        accentClass: itemId === 'hoa_u_lan' ? 'text-[#9ce0ff]' : 'text-[#f2e2c9]',
      };
    }
    case 'dan_hoan_hoi_khi':
    case 'bot_tro_ho_than':
    case 'huyet_dan_cap_toc':
    case 'linh_tuc_dan': {
      const def = CONSUMABLE_DEFINITIONS[itemId];
      const qty = inventory.consumables[itemId] ?? 0;
      return {
        title: def.name,
        category: `Đan Dược Bỏ Túi · [1] Dùng / [2] Đổi · Sở hữu: x${qty}`,
        lore: def.description,
        accentClass: itemId === 'linh_tuc_dan' ? 'text-[#9ce0ff]' : 'text-[#9ce0ad]',
      };
    }
    case 'lenh_bai':
      return {
        title: 'Lệnh Bài Âm Ti',
        category: 'Vật Phẩm Cốt Truyện · x1',
        lore: 'Thẻ gỗ trầm khắc ấn triện của Thập Điện Diêm Vương, rơi xuống dưới chân ngai đá khi xiềng Kim Quang giáng xuống. Mang dấu ấn quyền hành mở cổng vào Sảnh Đá Vỡ.',
        accentClass: 'text-[#f5c762]',
      };
    case 'chia_khoa_cau':
      return {
        title: 'Chìa Khóa Cầu Nại Hà',
        category: 'Vật Phẩm Cốt Truyện · x1',
        lore: 'Chiếc chìa đồng khảm ngọc lục bảo vương bùn lạnh đáy hầm mộ cổ. Tiếng khóa xoay vang vọng như lời gọi hồn bên đầu cầu đá rêu phong.',
        accentClass: 'text-[#8ef0c8]',
      };
    case 'chia_khoa_nam_thien':
      return {
        title: 'Chìa Khóa Nam Thiên Môn',
        category: 'Vật Phẩm Cốt Truyện · x1',
        lore: 'Chìa vàng chạm khắc vân mây Nam Thiên, rơi xuống Khe Nứt Vong Hồn cùng những mảnh vỡ thiên trụ. Chỉ có nó mới phá được phong ấn ngọc trước điện gác của Ngưu Đầu và Mã Diện.',
        accentClass: 'text-[#ffe082]',
      };
    case 'an_tin_nam_thien':
      return {
        title: 'Ấn Tín Nam Thiên Môn',
        category: 'Bảo Vật Hồi I · x1',
        lore: 'Ngọc ấn rực ánh thiên lôi kết tinh từ chấp niệm của hai vị trấn môn thần tướng. Ánh sáng từ ấn tín đủ sức rạch tan màn sương đáy Vong Xuyên mở đường lên Thượng Giới.',
        accentClass: 'text-[#ffd875]',
      };
    case 'than_thiet':
    case 'khoi_than_thiet_lon':
    case 'manh_than_thiet_co':
    case 'than_thiet_nguyen_khoi': {
      const mdef = UPGRADE_MATERIAL_DEFINITIONS[itemId];
      const qty =
        inventory.upgradeMaterials?.[itemId] ??
        (itemId === 'than_thiet' ? inventory.thanThiet : 0);
      return {
        title: mdef.name,
        category: `${mdef.tierLabel} · Sở hữu: x${qty}`,
        lore: mdef.description,
        accentClass:
          itemId === 'than_thiet_nguyen_khoi'
            ? 'text-[#ffe88a]'
            : itemId === 'manh_than_thiet_co'
              ? 'text-[#d9b3ff]'
              : itemId === 'khoi_than_thiet_lon'
                ? 'text-[#ffaa6b]'
                : 'text-[#f0be7a]',
      };
    }
    case 'bi_kip_ho_than':
    case 'bi_kip_huyet_dan':
    case 'bi_kip_ngam_ruou_am_ty': {
      const rdef = RECIPE_DEFINITIONS[itemId];
      return {
        title: rdef.name,
        category: 'Cuộn Công Thức Cổ · Đã Khai Mở',
        lore: rdef.description,
        accentClass: 'text-[#f5d590]',
      };
    }
    case 'sung_hoa_mai':
      return {
        title: 'Súng Hỏa Mai',
        category: 'Binh Khí Viễn Chiến · Đang Trang Bị · [Ctrl + Chuột Phải] hoặc [Q]',
        lore: 'Khẩu hỏa mai nòng sắt rèn theo kiểu Đại Việt do Linh Hồn Kỵ Sĩ Vô Danh trao lại sau khi giải thoát chiến mã nơi Hỏa Vực. Hỏa dược bùng nổ đúng khoảnh khắc kẻ địch vung đòn sẽ cắt đứt hoàn toàn thế tấn công của chúng.',
        accentClass: 'text-[#ffd082]',
      };
    case 'vong_cuong_huyet_ma':
      return {
        title: 'Vòng Cương Huyết Mã',
        category: 'Di Vật Nhiệm Vụ · x1',
        lore: 'Chiếc vòng cương sắt đen cháy xém còn âm ỉ huyết hỏa từ chiến mã bất tử. Mang nó trở lại cho vị kỵ sĩ vô danh để chấm dứt lời nguyền bất diệt nơi vực sâu.',
        accentClass: 'text-[#ff7e66]',
      };
    case 'bua_hoa_nguc':
    case 'bua_vong_tinh':
    case 'hoa_nguc_xung_kich':
    case 'thien_loi_giang_the': {
      const sdef = SPELL_DEFINITIONS[itemId];
      const isEquipped = inventory.equippedSpell === itemId;
      return {
        title: sdef.name,
        category: `${sdef.school}${isEquipped ? ' · Đang Trang Bị' : ''} · Phím [C]`,
        lore: sdef.lore,
        accentClass:
          itemId === 'bua_vong_tinh'
            ? 'text-[#72f2c8]'
            : itemId === 'thien_loi_giang_the'
              ? 'text-[#e9d5ff]'
              : itemId === 'hoa_nguc_xung_kich'
                ? 'text-[#ff7a59]'
                : 'text-[#ff9c54]',
      };
    }
    case 'tan_tro_manh_ba':
    case 'tan_tro_huyet_ma':
    case 'tan_tro_nguu_ma': {
      const ashDef = BOSS_ASH_DEFINITIONS[itemId];
      const qty = inventory.bossAshes?.[itemId] ?? 0;
      return {
        title: ashDef.name,
        category: `Tàn Tro Linh Hồn Trùm · ${ashDef.flameLabel} · Sở hữu: x${qty}`,
        lore: ashDef.lore,
        accentClass:
          itemId === 'tan_tro_manh_ba'
            ? 'text-[#4ade80]'
            : itemId === 'tan_tro_huyet_ma'
              ? 'text-[#f87171]'
              : 'text-[#c084fc]',
      };
    }
    case 'phep_thuat_locked':
    case 'vien_chien_locked':
      return {
        title: 'Bình Hồ Lô Chấp Niệm',
        category: 'Pháp Bảo Luyện Tửu · Phím [R]',
        lore: 'Quả bầu cổ khắc ấn chú Âm Ti, ủ thứ rượu nồng chưng từ sương lạnh biên ải và tro hương trầm.',
        accentClass: 'text-[#f5c762]',
      };
  }
}

function getOwnedMaterialCount(inventory: InventoryState, id: UpgradeMaterialId): number {
  if (inventory.upgradeMaterials) {
    return inventory.upgradeMaterials[id] ?? 0;
  }
  return id === 'than_thiet' ? inventory.thanThiet : 0;
}

export const InventoryModal: React.FC<InventoryModalProps> = ({
  inventory,
  onEquipWeapon,
  onEquipArmor,
  onEquipSpell,
  onConsumeBossAsh,
  onClose,
}) => {
  const equippedWeaponId: WeaponId = inventory.equippedWeapon ?? 'huyet_linh_dao';
  const equippedWeaponDef = WEAPON_DEFINITIONS[equippedWeaponId];
  const ownedWeaponsList = WEAPON_ORDER.filter((id) =>
    (inventory.ownedWeapons ?? ['huyet_linh_dao']).includes(id),
  );
  const ownedSpellsList = SPELL_ORDER.filter(
    (id) =>
      (inventory.ownedSpells ?? (inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : [])).includes(id),
  );
  const equippedSpellId: SpellId | null =
    inventory.equippedSpell ?? (ownedSpellsList.length > 0 ? ownedSpellsList[0] : null);
  const equippedSpellDef = equippedSpellId ? SPELL_DEFINITIONS[equippedSpellId] : null;
  const ownedBossAshesList = BOSS_ASH_ORDER.filter(
    (id) => (inventory.bossAshes?.[id] ?? 0) > 0,
  );

  const [activeTab, setActiveTab] = useState<InventoryTab>('binh_dao');
  const [selectedItem, setSelectedItem] = useState<InspectItemId>(equippedWeaponId);
  const [armorWarning, setArmorWarning] = useState<string | null>(null);
  const equippedWeaponLevel = getItemUpgradeLevel(inventory, equippedWeaponId);
  const equippedArmorLevel = getItemUpgradeLevel(inventory, inventory.equippedArmor);
  const armorStats = getArmorStats(equippedArmorLevel, inventory.equippedArmor);
  const inspectMeta = getInspectMeta(selectedItem, inventory);

  const selectedBossAshId: BossAshId | null = isBossAshItem(selectedItem) ? selectedItem : null;
  const selectedBossAshQty = selectedBossAshId ? (inventory.bossAshes?.[selectedBossAshId] ?? 0) : 0;

  // Press [1] while inspecting an owned Boss Soul Ash to crush & absorb its Hồn Phách immediately
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Digit1' && selectedBossAshId && selectedBossAshQty > 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
        onConsumeBossAsh(selectedBossAshId);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [selectedBossAshId, selectedBossAshQty, onConsumeBossAsh]);

  const equippedOverencumbered = isArmorOverencumbered(
    inventory.equippedArmor,
    inventory.attributes.endurance,
  );

  const ownedArmorsList = ARMOR_ORDER.filter((id) => inventory.ownedArmors.includes(id));
  const ownedHerbsList = HERB_ORDER.filter((id) => (inventory.herbs[id] ?? 0) > 0);
  const ownedConsumablesList = CONSUMABLE_ORDER.filter(
    (id) => (inventory.consumables[id] ?? 0) > 0,
  );
  const ownedMaterialsList = UPGRADE_MATERIAL_ORDER.filter(
    (id) => getOwnedMaterialCount(inventory, id) > 0,
  );
  const ownedRecipesList = RECIPE_ORDER.filter((id) =>
    (inventory.unlockedRecipes ?? []).includes(id),
  );

  const handleEquipClick = (armorId: ArmorId) => {
    setSelectedItem(armorId);
    const check = canEquipArmor(armorId, inventory.attributes.endurance);
    if (!check.ok) {
      setArmorWarning(
        'Trọng giáp vượt quá căn cơ Bền Bỉ hiện tại — thân pháp né tránh sẽ trở nên nặng nề.',
      );
      onEquipArmor(armorId);
      return;
    }
    setArmorWarning(null);
    onEquipArmor(armorId);
  };

  const handleTabChange = (tab: InventoryTab) => {
    setActiveTab(tab);
    setArmorWarning(null);
    switch (tab) {
      case 'binh_dao':
        setSelectedItem(equippedWeaponId);
        break;
      case 'giap_tru':
        setSelectedItem(inventory.equippedArmor);
        break;
      case 'phep_thuat':
        setSelectedItem(equippedSpellId ?? ownedSpellsList[0] ?? equippedWeaponId);
        break;
      case 'vien_chien':
        setSelectedItem(inventory.hasSungHoaMai ? 'sung_hoa_mai' : equippedWeaponId);
        break;
      case 'duoc_lieu':
        if (ownedHerbsList.length > 0) {
          setSelectedItem(ownedHerbsList[0]);
        } else if (ownedConsumablesList.length > 0) {
          setSelectedItem(ownedConsumablesList[0]);
        } else {
          setSelectedItem('binh_ho_lo');
        }
        break;
      case 'vat_pham':
        if (ownedBossAshesList.length > 0) {
          setSelectedItem(ownedBossAshesList[0]);
        } else if (inventory.hasAnTinNamThienMon) {
          setSelectedItem('an_tin_nam_thien');
        } else if (inventory.hasVongCuongHuyetMa) {
          setSelectedItem('vong_cuong_huyet_ma');
        } else if (inventory.hasChiaKhoaNamThienMon) {
          setSelectedItem('chia_khoa_nam_thien');
        } else if (inventory.hasChiaKhoaCauNaiHa) {
          setSelectedItem('chia_khoa_cau');
        } else if (inventory.hasLenhBai) {
          setSelectedItem('lenh_bai');
        } else if (ownedRecipesList.length > 0) {
          setSelectedItem(ownedRecipesList[0]);
        } else if (ownedMaterialsList.length > 0) {
          setSelectedItem(ownedMaterialsList[0]);
        } else {
          setSelectedItem('binh_ho_lo');
        }
        break;
    }
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center p-4 md:p-6 bg-[#080607]/84"
      role="dialog"
      aria-modal="true"
      aria-label="Kho Đồ và Trang Bị"
    >
      <div className="w-full max-w-5xl flex flex-col">
        {/* Top Bamboo Scroll Roller */}
        <div className="bamboo-roller h-4 w-[102%] -ml-[1%] border border-[#24160b] relative flex items-center justify-between px-3">
          <span className="w-3 h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
          <span className="w-3 h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
        </div>

        {/* Main Scroll Body */}
        <div className="bamboo-scroll-bg pixel-frame px-5 py-4 md:px-7 md:py-5 max-h-[84vh] overflow-y-auto bronze-scroll">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#59432d] pb-3 mb-4">
            <div>
              <h2 className="font-display font-bold text-xl md:text-2xl tracking-[0.1em] text-[#f2e2c9]">
                CUỘN HÀNH TRANG &amp; BINH KHÍ
              </h2>
              <p className="text-xs text-[#b8a285] mt-0.5">
                Chọn bất kỳ trang bị hoặc vật phẩm nào để giám định minh họa chi tiết &amp; tích sử
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-[#3d171a] hover:bg-[#572024] border border-[#9e733b] text-xs font-semibold text-[#f5e7d0] cursor-pointer whitespace-nowrap shrink-0"
            >
              Đóng [I / Esc]
            </button>
          </div>

          {/* Two-column layout: Left Equipped | Right 140x140 Preview + 6-Tab Backpack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* LEFT COLUMN: Trang Bị Đang Mang Trên Người */}
            <section className="lg:col-span-5 flex flex-col gap-3.5 border-b lg:border-b-0 lg:border-r border-[#473628] pb-4 lg:pb-0 lg:pr-5">
              <h3 className="font-display font-bold text-sm tracking-[0.14em] uppercase text-[#d9b273]">
                Trang Bị Đang Mang
              </h3>

              {/* Tay Phải (2 ô) */}
              <div>
                <div className="text-xs font-semibold text-[#c7b397] mb-1.5">Tay Phải (2 ô)</div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(equippedWeaponId)}
                    className={`text-left p-2.5 bg-[#291716] border-2 flex flex-col gap-1 cursor-pointer transition-colors ${
                      selectedItem === equippedWeaponId
                        ? 'border-[#f0c259] shadow-[0_0_12px_rgba(240,194,89,0.22)]'
                        : 'border-[#a8262e] hover:border-[#d97757]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full gap-1">
                      <span className="text-xs font-bold text-[#ff9c9c] truncate">
                        {equippedWeaponDef.name}
                        {equippedWeaponLevel > 0 ? ` +${equippedWeaponLevel}` : ''}
                      </span>
                      <span className="font-mono-num text-[10px] text-[#e0b872] shrink-0">Ô 1</span>
                    </div>
                    <span className="text-[11px] text-[#d6c2b0] truncate">
                      {equippedWeaponDef.weaponClass}
                    </span>
                  </button>
                  <div className="p-2.5 bg-[#17120f] border border-dashed border-[#4d3c2d] flex flex-col justify-center">
                    <span className="text-xs text-[#7d6c5a]">Ô 2 — Trống</span>
                    <span className="text-[11px] text-[#665748] mt-0.5">Chưa có binh khí phụ</span>
                  </div>
                </div>
              </div>

              {/* Tay Trái (2 ô) */}
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#c7b397]">Tay Trái (2 ô)</span>
                  <span className="text-[11px] text-[#9e8a70]">
                    Cầm {equippedWeaponDef.name} bằng hai tay
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="p-2.5 bg-[#17120f] border border-dashed border-[#4d3c2d]">
                    <span className="text-xs text-[#7d6c5a]">Ô 1 — Trống</span>
                    <div className="text-[11px] text-[#665748] mt-0.5">Hồi I chưa khai mở</div>
                  </div>
                  <div className="p-2.5 bg-[#17120f] border border-dashed border-[#4d3c2d]">
                    <span className="text-xs text-[#7d6c5a]">Ô 2 — Trống</span>
                    <div className="text-[11px] text-[#665748] mt-0.5">Hồi I chưa khai mở</div>
                  </div>
                </div>
              </div>

              {/* Giáp Trụ */}
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#c7b397]">Giáp Trụ</span>
                  <span className="font-mono-num text-[11px] text-[#9ce0ad]">
                    Bền Bỉ: {inventory.attributes.endurance}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(inventory.equippedArmor)}
                  className={`w-full text-left p-2.5 bg-[#211a16] border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    selectedItem === inventory.equippedArmor
                      ? 'border-[#f0c259] bg-[#292019]'
                      : 'border-[#785c3e] hover:border-[#b08858]'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="text-xs font-bold text-[#f0e0c6]">
                        {armorStats.armorName}
                        {equippedArmorLevel > 0 ? ` +${equippedArmorLevel}` : ''}
                      </div>
                      {equippedOverencumbered && (
                        <span className="px-1.5 py-0.5 bg-[#47240b] border border-[#f09b38] text-[9px] font-bold tracking-wider text-[#ffd180]">
                          QUÁ TẢI · LĂN NẶNG
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#b3a088] mt-0.5">
                      {armorStats.armorNote}
                    </div>
                  </div>
                  <span
                    className={`font-mono-num text-[10px] shrink-0 ${
                      equippedOverencumbered ? 'text-[#ff9c66] font-bold' : 'text-[#e0b872]'
                    }`}
                  >
                    YC Bền Bỉ {armorStats.enduranceRequired}
                  </span>
                </button>
              </div>

              {/* Compact 5-Stat Soulslike Căn Cơ Readout */}
              <div className="p-2.5 bg-[#15100d] border border-[#473628]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-display font-bold tracking-wider uppercase text-[#d9b273]">
                    Căn Cơ Võ Giả
                  </span>
                  <span className="font-mono-num text-[11px] text-[#f5c762]">
                    Cấp {inventory.attributes.level}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5 text-center">
                  {STAT_ORDER.map((statKey) => {
                    const sdef = STAT_DEFINITIONS[statKey];
                    return (
                      <div key={statKey} className="bg-[#1c1511] border border-[#3a2c20] py-1 px-1">
                        <div className="text-[9px] text-[#b3a088] truncate">{sdef.name}</div>
                        <div
                          className="font-mono-num font-bold text-xs mt-0.5"
                          style={{ color: sdef.accent }}
                        >
                          {inventory.attributes[statKey]}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Ô Phép Thuật & Viễn Chiến — Chỉ hiển thị trang bị đã sở hữu */}
              <div>
                <div className="text-xs font-semibold text-[#c7b397] mb-1.5">
                  Phép Thuật &amp; Viễn Chiến
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {equippedSpellDef && equippedSpellId ? (
                    <button
                      type="button"
                      onClick={() => setSelectedItem(equippedSpellId)}
                      className={`text-left p-2.5 bg-[#2a1510] border-2 flex flex-col gap-1 cursor-pointer transition-colors ${
                        selectedItem === equippedSpellId
                          ? 'border-[#f0c259] shadow-[0_0_12px_rgba(240,194,89,0.22)]'
                          : 'border-[#d95b2b] hover:border-[#ff8c42]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[#ffaa5c] truncate">
                          {equippedSpellDef.name}
                        </span>
                        <span className="font-mono-num text-[10px] text-[#ffe08a] shrink-0">[C]</span>
                      </div>
                      <span className="text-[11px] text-[#e0c2a8] truncate">
                        {equippedSpellDef.school}
                      </span>
                    </button>
                  ) : (
                    <div className="p-2.5 bg-[#17120f] border border-dashed border-[#4d3c2d] flex flex-col justify-center">
                      <span className="text-xs text-[#7d6c5a]">Phép Thuật — Trống</span>
                      <span className="text-[11px] text-[#665748] mt-0.5">Chưa trang bị</span>
                    </div>
                  )}

                  {inventory.hasSungHoaMai ? (
                    <button
                      type="button"
                      onClick={() => setSelectedItem('sung_hoa_mai')}
                      className={`text-left p-2.5 bg-[#241911] border-2 flex flex-col gap-1 cursor-pointer transition-colors ${
                        selectedItem === 'sung_hoa_mai'
                          ? 'border-[#f0c259] shadow-[0_0_12px_rgba(240,194,89,0.22)]'
                          : 'border-[#c48d3b] hover:border-[#f0c259]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[#ffd27d] truncate">
                          Súng Hỏa Mai
                        </span>
                        <span className="font-mono-num text-[10px] text-[#f5e2ba] shrink-0">[Ctrl+Chuột Phải / Q]</span>
                      </div>
                      <span className="text-[11px] text-[#d6c2a5]">
                        [Ctrl + Chuột Phải] hoặc [Q] Bắn Súng
                      </span>
                    </button>
                  ) : (
                    <div className="p-2.5 bg-[#17120f] border border-dashed border-[#4d3c2d] flex flex-col justify-center">
                      <span className="text-xs text-[#7d6c5a]">Viễn Chiến — Trống</span>
                      <span className="text-[11px] text-[#665748] mt-0.5">Chưa trang bị</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Bình Hồ Lô — 2 Dược Liệu Đang Ngâm */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#c7b397]">
                    Bình Hồ Lô (Dược liệu đang ngâm)
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedItem('binh_ho_lo')}
                    className="text-[11px] text-[#e6bc70] hover:text-[#ffe19c] underline cursor-pointer"
                  >
                    Xem Hồ Lô
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {[0, 1].map((slotIdx) => {
                    const herbId = inventory.steepedHerbs[slotIdx];
                    const def = herbId ? HERB_DEFINITIONS[herbId] : null;
                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        onClick={() => setSelectedItem(herbId ?? 'binh_ho_lo')}
                        className={`text-left p-2.5 border cursor-pointer transition-colors ${
                          def
                            ? selectedItem === herbId
                              ? 'bg-[#2c2016] border-[#f0c259]'
                              : 'bg-[#241b14] border-[#9e733b] hover:border-[#cfa057]'
                            : 'bg-[#17120f] border-dashed border-[#4d3c2d] hover:border-[#785e44]'
                        }`}
                      >
                        {def ? (
                          <>
                            <div className="flex items-center gap-1.5">
                              <span
                                className="w-2.5 h-2.5 inline-block shrink-0"
                                style={{ backgroundColor: def.accent }}
                                aria-hidden="true"
                              />
                              <span className="text-xs font-bold text-[#f2e2c9] truncate">
                                {def.name}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#c7b397] mt-1">{def.shortEffect}</div>
                          </>
                        ) : (
                          <>
                            <span className="text-xs text-[#7d6c5a]">Ngăn ngâm {slotIdx + 1}</span>
                            <div className="text-[11px] text-[#665748] mt-0.5">
                              Chưa ngâm (Luyện tại Lư Hương)
                            </div>
                          </>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* RIGHT COLUMN: Dedicated 140x140px Animated Pixel-Art Preview + Túi Đồ 6 Ngăn */}
            <section className="lg:col-span-7 flex flex-col gap-3.5">
              {/* DEDICATED 140x140px ANIMATED PIXEL-ART ILLUSTRATION INSPECTION PANEL */}
              <div
                className="p-3.5 bg-[#120d0c] border-2 border-[#7a5b38] shadow-[inset_0_0_24px_rgba(0,0,0,0.75)] flex flex-col sm:flex-row gap-4 items-center sm:items-stretch"
                data-testid="inventory-preview-panel"
              >
                <div className="relative p-1 bg-[#1e1510] border-2 border-[#c9973e] shadow-[0_0_18px_rgba(168,38,46,0.28)] shrink-0">
                  <ItemPreviewCanvas
                    itemId={selectedItem}
                    size={140}
                    itemLevel={getItemUpgradeLevel(inventory, selectedItem)}
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div>
                    <div className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#c7a46b]">
                      {inspectMeta.category}
                    </div>
                    <h4
                      className={`font-display font-bold text-lg md:text-xl leading-tight mt-0.5 ${inspectMeta.accentClass}`}
                      data-testid="inventory-preview-title"
                    >
                      {inspectMeta.title}
                    </h4>
                  </div>
                  <p className="text-xs text-[#d6c7b2] italic leading-relaxed mt-2.5 pt-2.5 border-t border-[#3b2c20]">
                    {inspectMeta.lore}
                  </p>
                  {selectedBossAshId && selectedBossAshQty > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#3b2c20] flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onConsumeBossAsh(selectedBossAshId)}
                        className="px-3 py-1.5 bg-[#5e1820] hover:bg-[#7d202b] border border-[#e0b865] text-xs font-display font-bold tracking-wider text-[#fff2d6] cursor-pointer transition-colors"
                      >
                        Bóp Nát Hấp Thụ +{BOSS_ASH_DEFINITIONS[selectedBossAshId].soulValue} Hồn Phách [1]
                      </button>
                      <span className="text-[11px] text-[#bfa98c]">
                        Hoặc cất giữ cho Thợ Rèn ở Hồi II
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* 6-Tab Selector */}
              <div
                className="flex flex-wrap gap-1.5 border-b border-[#473628] pb-2.5"
                role="tablist"
                aria-label="Ngăn túi đồ"
              >
                {TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleTabChange(tab.id)}
                      className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#6e1a21] border-[#c9973e] text-[#fff2dc]'
                          : 'bg-[#1a1410] border-[#4d3a2a] text-[#bda88d] hover:text-[#f2e2c9] hover:border-[#785b40]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Tab Panels */}
              <div className="flex-1 min-h-[190px] max-h-[34vh] overflow-y-auto bronze-scroll pt-0.5 pr-2">
                {activeTab === 'binh_dao' && (
                  <div className="flex flex-col gap-2.5">
                    {ownedWeaponsList.map((wid) => {
                      const wdef = WEAPON_DEFINITIONS[wid];
                      const isSelected = selectedItem === wid;
                      const isEquipped = equippedWeaponId === wid;
                      const widLevel = getItemUpgradeLevel(inventory, wid);
                      return (
                        <div
                          key={wid}
                          onClick={() => setSelectedItem(wid)}
                          className={`w-full text-left p-3.5 bg-[#1a1310] border cursor-pointer transition-colors ${
                            isSelected
                              ? 'border-[#f0c259]'
                              : 'border-[#634832] hover:border-[#9e733b]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4 border-b border-[#3d2d21] pb-2 mb-2">
                            <div>
                              <h4
                                className="font-display font-bold text-base"
                                style={{ color: wdef.accent }}
                              >
                                {wdef.name}
                                {widLevel > 0 ? ` +${widLevel}` : ''}
                              </h4>
                              <p className="text-xs text-[#c7a879] mt-0.5">
                                {wdef.weaponClass} · {wdef.description}
                              </p>
                            </div>
                            <div className="shrink-0">
                              {isEquipped ? (
                                <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                                  Đang Trang Bị
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedItem(wid);
                                    onEquipWeapon(wid);
                                  }}
                                  className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] transition-colors cursor-pointer"
                                >
                                  Trang Bị
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-[#cfc0ab] italic leading-relaxed">
                            {wdef.lore}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === 'giap_tru' && (
                  <div className="flex flex-col gap-2.5">
                    {armorWarning && (
                      <div
                        role="alert"
                        className="px-3 py-2 bg-[#361014] border border-[#d9414e] text-xs font-semibold text-[#ff949b]"
                      >
                        {armorWarning}
                      </div>
                    )}
                    {ownedArmorsList.map((armorId) => {
                      const def = ARMOR_DEFINITIONS[armorId];
                      const isEquipped = inventory.equippedArmor === armorId;
                      const meetsEndurance = inventory.attributes.endurance >= def.enduranceRequired;
                      const isSelected = selectedItem === armorId;
                      const thisArmorLevel = getItemUpgradeLevel(inventory, armorId);
                      return (
                        <div
                          key={armorId}
                          onClick={() => setSelectedItem(armorId)}
                          className={`w-full text-left p-3 bg-[#1a1310] border cursor-pointer transition-colors ${
                            isSelected
                              ? 'border-[#f0c259]'
                              : 'border-[#634832] hover:border-[#9e733b]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 border-b border-[#3d2d21] pb-2 mb-2">
                            <div>
                              <h4 className="font-display font-bold text-sm text-[#f0e0c6]">
                                {def.name}
                                {thisArmorLevel > 0 ? ` +${thisArmorLevel}` : ''}
                              </h4>
                              <p className="text-[11px] text-[#c7a879] mt-0.5">
                                {def.weightClass}
                                {!meetsEndurance && (
                                  <span className="text-[#ff9466]"> · Trọng Giáp Nặng</span>
                                )}
                              </p>
                            </div>
                            <div className="shrink-0">
                              {isEquipped ? (
                                <span
                                  className={`font-mono-num text-xs font-bold ${
                                    meetsEndurance ? 'text-[#f5c762]' : 'text-[#ffaa5c]'
                                  }`}
                                >
                                  {meetsEndurance ? 'Đang Mặc' : 'Đang Mặc (Quá Tải)'}
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEquipClick(armorId);
                                  }}
                                  className={`px-3 py-1 border text-xs font-display font-bold transition-colors cursor-pointer ${
                                    meetsEndurance
                                      ? 'bg-[#6e4a20] hover:bg-[#8a5d29] border-[#e0b865] text-[#fff6e3]'
                                      : 'bg-[#45240e] hover:bg-[#5c3012] border-[#e8983c] text-[#ffd494]'
                                  }`}
                                >
                                  {meetsEndurance ? 'Trang Bị' : 'Mặc (Quá Tải)'}
                                </button>
                              )}
                            </div>
                          </div>
                          <p className="text-xs text-[#cfc0ab] italic leading-relaxed">
                            {def.lore}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeTab === 'phep_thuat' && (
                  ownedSpellsList.length > 0 ? (
                    <div className="flex flex-col gap-2.5">
                      {ownedSpellsList.map((sid) => {
                        const sdef = SPELL_DEFINITIONS[sid];
                        const isSelected = selectedItem === sid;
                        const isEquipped = equippedSpellId === sid;
                        return (
                          <div
                            key={sid}
                            onClick={() => setSelectedItem(sid)}
                            className={`w-full text-left p-3.5 bg-[#21130e] border cursor-pointer transition-colors ${
                              isSelected
                                ? 'border-[#f0c259]'
                                : 'border-[#8a4d2c] hover:border-[#ff8c42]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4 border-b border-[#4a2b1d] pb-2 mb-2">
                              <div>
                                <h4
                                  className="font-display font-bold text-base"
                                  style={{ color: sdef.accent }}
                                >
                                  {sdef.name}
                                </h4>
                                <p className="text-xs text-[#d6b28e] mt-0.5">
                                  {sdef.school} · {sdef.description} · Phím{' '}
                                  <span className="font-mono-num text-[#ffe08a]">[C]</span>
                                </p>
                              </div>
                              <div className="shrink-0">
                                {isEquipped ? (
                                  <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                                    Đang Trang Bị
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedItem(sid);
                                      onEquipSpell(sid);
                                    }}
                                    className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] transition-colors cursor-pointer"
                                  >
                                    Trang Bị
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-[#d6c2ab] italic leading-relaxed">
                              {sdef.lore}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="w-full p-5 bg-[#161110] border border-[#3d2f24] text-center">
                      <p className="text-xs text-[#a8947d] italic">
                        Chưa sở hữu phép thuật nào trong hành trang.
                      </p>
                    </div>
                  )
                )}

                {activeTab === 'vien_chien' && (
                  inventory.hasSungHoaMai ? (
                    <button
                      type="button"
                      onClick={() => setSelectedItem('sung_hoa_mai')}
                      className={`w-full text-left p-3.5 bg-[#1c1510] border cursor-pointer transition-colors ${
                        selectedItem === 'sung_hoa_mai'
                          ? 'border-[#f0c259]'
                          : 'border-[#9e733b] hover:border-[#d9a74a]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 border-b border-[#3d2d21] pb-2 mb-2">
                        <div>
                          <h4 className="font-display font-bold text-base text-[#ffd27d]">
                            Súng Hỏa Mai
                          </h4>
                          <p className="text-xs text-[#c7a879] mt-0.5">
                            Hỏa Khí Đại Việt · <span className="font-mono-num text-[#ffe08a]">[Ctrl + Chuột Phải]</span> hoặc <span className="font-mono-num text-[#ffe08a]">[Q]</span> Bắn Súng
                          </p>
                        </div>
                        <span className="font-mono-num text-xs font-bold text-[#f5c762]">Đang Trang Bị</span>
                      </div>
                      <p className="text-xs text-[#cfc0ab] italic leading-relaxed">
                        Khẩu hỏa mai nòng sắt từ chiến trường phương Nam, tiếng nổ đanh gọn đủ cắt đứt khí thế hung tàn của quỷ dữ.
                      </p>
                    </button>
                  ) : (
                    <div className="w-full p-5 bg-[#161110] border border-[#3d2f24] text-center">
                      <p className="text-xs text-[#a8947d] italic">
                        Chưa sở hữu binh khí viễn chiến nào trong hành trang.
                      </p>
                    </div>
                  )
                )}

                {activeTab === 'duoc_lieu' && (
                  <div className="flex flex-col gap-2.5">
                    {ownedHerbsList.length === 0 && ownedConsumablesList.length === 0 ? (
                      <div className="w-full p-5 bg-[#161110] border border-[#3d2f24] text-center">
                        <p className="text-xs text-[#a8947d] italic">
                          Chưa có dược liệu hay đan dược nào trong túi đồ.
                        </p>
                      </div>
                    ) : (
                      <>
                        {ownedHerbsList.map((id) => {
                          const def = HERB_DEFINITIONS[id];
                          const count = inventory.herbs[id] ?? 0;
                          const isSteeped = inventory.steepedHerbs.includes(id);
                          const isSelected = selectedItem === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => setSelectedItem(id)}
                              className={`w-full text-left p-2.5 border cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#261c15] border-[#f0c259]'
                                  : 'bg-[#1c1511] border-[#6e5236] hover:border-[#a87e4e]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2">
                                  <span
                                    className="w-3 h-3 inline-block shrink-0"
                                    style={{ backgroundColor: def.accent }}
                                    aria-hidden="true"
                                  />
                                  <span className="font-display font-bold text-sm text-[#f2e2c9]">
                                    {def.name}
                                  </span>
                                  {isSteeped && (
                                    <span className="text-[11px] text-[#f5c762]">· Đang ngâm</span>
                                  )}
                                </div>
                                <span className="font-mono-num text-xs font-bold text-[#e8d5b8]">
                                  Số lượng: {count}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#c7b397] mt-1">{def.shortEffect}</p>
                            </button>
                          );
                        })}

                        {ownedConsumablesList.length > 0 && (
                          <div className="pt-2 border-t border-[#473628]">
                            <div className="text-[11px] font-display font-bold tracking-wider uppercase text-[#9ce0ad] mb-2">
                              Vật Phẩm Tiêu Hao Bỏ Túi ([2] Đổi · [1] Dùng)
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {ownedConsumablesList.map((cid) => {
                                const cdef = CONSUMABLE_DEFINITIONS[cid];
                                const qty = inventory.consumables[cid] ?? 0;
                                const isSelected = selectedItem === cid;
                                return (
                                  <button
                                    key={cid}
                                    type="button"
                                    onClick={() => setSelectedItem(cid)}
                                    className={`text-left p-2.5 border cursor-pointer transition-colors ${
                                      isSelected
                                        ? 'bg-[#23261b] border-[#f0c259]'
                                        : 'bg-[#1b1a14] border-[#6e7d55] hover:border-[#9eb578]'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="text-xs font-bold text-[#f2e2c9] truncate">
                                        {cdef.name}
                                      </span>
                                      <span className="font-mono-num text-[11px] text-[#f5c762] shrink-0">
                                        x{qty}
                                      </span>
                                    </div>
                                    <div className="text-[10px] text-[#bfa98c] mt-0.5 truncate">
                                      {cdef.shortEffect}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}

                {activeTab === 'vat_pham' && (
                  <div className="flex flex-col gap-2.5">
                    {ownedBossAshesList.length === 0 &&
                    ownedMaterialsList.length === 0 &&
                    ownedRecipesList.length === 0 &&
                    !inventory.hasLenhBai &&
                    !inventory.hasChiaKhoaCauNaiHa &&
                    !inventory.hasChiaKhoaNamThienMon &&
                    !inventory.hasVongCuongHuyetMa &&
                    !inventory.hasAnTinNamThienMon ? (
                      <div className="w-full p-5 bg-[#161110] border border-[#3d2f24] text-center">
                        <p className="text-xs text-[#a8947d] italic">
                          Chưa thu thập vật phẩm quan trọng hay nguyên liệu rèn đúc nào.
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Boss Soul Ashes (Tàn Tro Linh Hồn Trùm) */}
                        {ownedBossAshesList.map((ashId) => {
                          const ashDef = BOSS_ASH_DEFINITIONS[ashId];
                          const qty = inventory.bossAshes?.[ashId] ?? 0;
                          const isSelected = selectedItem === ashId;
                          return (
                            <div
                              key={ashId}
                              onClick={() => setSelectedItem(ashId)}
                              className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#251a1b] border-[#f0c259]'
                                  : 'bg-[#191214] border-[#785360] hover:border-[#c9973e]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span
                                    className="w-3 h-3 shrink-0"
                                    style={{ backgroundColor: ashDef.flameColor }}
                                    aria-hidden="true"
                                  />
                                  <div className="min-w-0">
                                    <div
                                      className="font-display font-bold text-sm truncate"
                                      style={{ color: ashDef.flameColor }}
                                    >
                                      {ashDef.name}
                                    </div>
                                    <div className="text-[11px] text-[#cbb8a0] mt-0.5">
                                      Tàn Tro Linh Hồn Trùm · {ashDef.flameLabel}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="font-mono-num text-xs font-bold text-[#f2e2c9]">
                                    x{qty}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedItem(ashId);
                                      onConsumeBossAsh(ashId);
                                    }}
                                    className="px-2.5 py-1 bg-[#5e1820] hover:bg-[#7d202b] border border-[#d9a74a] text-[11px] font-display font-bold text-[#fff2d6] cursor-pointer whitespace-nowrap"
                                  >
                                    Bóp Nát (+{ashDef.soulValue}) [1]
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                        {ownedMaterialsList.map((matId) => {
                          const mdef = UPGRADE_MATERIAL_DEFINITIONS[matId];
                          const qty = getOwnedMaterialCount(inventory, matId);
                          const isSelected = selectedItem === matId;
                          return (
                            <button
                              key={matId}
                              type="button"
                              onClick={() => setSelectedItem(matId)}
                              className={`w-full text-left p-3 border flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#261c15] border-[#f0c259]'
                                  : 'bg-[#1b1410] border-[#6e5236] hover:border-[#a87e4e]'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span
                                  className="w-2.5 h-2.5 shrink-0"
                                  style={{ backgroundColor: mdef.accent }}
                                  aria-hidden="true"
                                />
                                <div className="min-w-0">
                                  <div className="font-display font-bold text-sm text-[#f5c762] truncate">
                                    {mdef.name}
                                  </div>
                                  <div className="text-[11px] text-[#bfa98c] mt-0.5">
                                    {mdef.tierLabel}
                                  </div>
                                </div>
                              </div>
                              <span className="font-mono-num text-xs font-bold text-[#f2e2c9] shrink-0">
                                x{qty}
                              </span>
                            </button>
                          );
                        })}

                        {ownedRecipesList.map((rid) => {
                          const rdef = RECIPE_DEFINITIONS[rid];
                          const isSelected = selectedItem === rid;
                          return (
                            <button
                              key={rid}
                              type="button"
                              onClick={() => setSelectedItem(rid)}
                              className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                                isSelected
                                  ? 'bg-[#261c15] border-[#f0c259]'
                                  : 'bg-[#1a1510] border-[#785e3a] hover:border-[#c99b4a]'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="font-display font-bold text-sm text-[#f5d590]">
                                  {rdef.name}
                                </h4>
                                <span className="font-mono-num text-[11px] text-[#d6c2a5] shrink-0">
                                  Cuộn Công Thức
                                </span>
                              </div>
                              <p className="text-xs text-[#c7b397] mt-1">{rdef.shortEffect}</p>
                            </button>
                          );
                        })}

                        {inventory.hasLenhBai && (
                          <button
                            type="button"
                            onClick={() => setSelectedItem('lenh_bai')}
                            className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                              selectedItem === 'lenh_bai'
                                ? 'bg-[#261c15] border-[#f0c259]'
                                : 'bg-[#1d1511] border-[#9e733b] hover:border-[#d6a251]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-display font-bold text-sm text-[#f5c762]">
                                Lệnh Bài Âm Ti
                              </h4>
                              <span className="font-mono-num text-xs text-[#d6c2a5]">x1</span>
                            </div>
                            <p className="text-xs text-[#c7b397] mt-1">
                              Dấu ấn mở khóa Cánh Cổng Sắt Âm Ti dẫn vào Sảnh Đá Vỡ.
                            </p>
                          </button>
                        )}

                        {inventory.hasChiaKhoaCauNaiHa && (
                          <button
                            type="button"
                            onClick={() => setSelectedItem('chia_khoa_cau')}
                            className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                              selectedItem === 'chia_khoa_cau'
                                ? 'bg-[#1d2b25] border-[#72ffd0]'
                                : 'bg-[#171c19] border-[#5fa88a] hover:border-[#8ef0c8]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-display font-bold text-sm text-[#8ef0c8]">
                                Chìa Khóa Cầu Nại Hà
                              </h4>
                              <span className="font-mono-num text-xs text-[#c7e6d9]">x1</span>
                            </div>
                            <p className="text-xs text-[#b0cfc3] mt-1">
                              Mở khóa Cánh Cổng Sắt Đầu Cầu vào Đình Canh của Mạnh Bà.
                            </p>
                          </button>
                        )}

                        {inventory.hasChiaKhoaNamThienMon && (
                          <button
                            type="button"
                            onClick={() => setSelectedItem('chia_khoa_nam_thien')}
                            className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                              selectedItem === 'chia_khoa_nam_thien'
                                ? 'bg-[#2b2214] border-[#ffd86b]'
                                : 'bg-[#1f1911] border-[#b88f3d] hover:border-[#f0c762]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-display font-bold text-sm text-[#ffe082]">
                                Chìa Khóa Nam Thiên Môn
                              </h4>
                              <span className="font-mono-num text-xs text-[#ecd8a8]">x1</span>
                            </div>
                            <p className="text-xs text-[#cbb895] mt-1">
                              Mở khóa Cổng Ngọc Nam Thiên Môn tiến vào võ đài trên đỉnh vực.
                            </p>
                          </button>
                        )}

                        {inventory.hasVongCuongHuyetMa && (
                          <button
                            type="button"
                            onClick={() => setSelectedItem('vong_cuong_huyet_ma')}
                            className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                              selectedItem === 'vong_cuong_huyet_ma'
                                ? 'bg-[#2e1511] border-[#ff7e54]'
                                : 'bg-[#211310] border-[#b84930] hover:border-[#f06e48]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-display font-bold text-sm text-[#ff8a66]">
                                Vòng Cương Huyết Mã
                              </h4>
                              <span className="font-mono-num text-xs text-[#f0c7b4]">x1</span>
                            </div>
                            <p className="text-xs text-[#c7a99b] mt-1">
                              Mang trả cho Linh Hồn Kỵ Sĩ Vô Danh trên vách Hỏa Vực.
                            </p>
                          </button>
                        )}

                        {inventory.hasAnTinNamThienMon && (
                          <button
                            type="button"
                            onClick={() => setSelectedItem('an_tin_nam_thien')}
                            className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                              selectedItem === 'an_tin_nam_thien'
                                ? 'bg-[#2e1e13] border-[#ffe38a]'
                                : 'bg-[#211711] border-[#d69f40] hover:border-[#ffdc7a]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-display font-bold text-sm text-[#ffd875]">
                                Ấn Tín Nam Thiên Môn
                              </h4>
                              <span className="font-mono-num text-xs text-[#ffe7a8]">x1</span>
                            </div>
                            <p className="text-xs text-[#d6c2a0] mt-1">
                              Bảo vật trấn môn rực thiên lôi — khai mở Cánh Cổng Ánh Sáng hoàn thành Hồi I.
                            </p>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </section>
          </div>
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
