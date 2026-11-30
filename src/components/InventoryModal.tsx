import React, { useEffect, useState } from 'react';
import {
  ARMOR_DEFINITIONS,
  ARMOR_ORDER,
  BOSS_ASH_DEFINITIONS,
  BOSS_ASH_ORDER,
  CONSUMABLE_DEFINITIONS,
  CONSUMABLE_ORDER,
  GOURD_UPGRADE_ITEM_DEFINITIONS,
  HERB_DEFINITIONS,
  HERB_ORDER,
  LINH_CHAU_HOAN_COT_DEFINITION,
  MANH_KHAC_PHU_DEFINITION,
  MAX_SPELL_SLOTS,
  RANGED_WEAPON_DEFINITIONS,
  RANGED_WEAPON_ORDER,
  RECIPE_DEFINITIONS,
  RECIPE_ORDER,
  RING_DEFINITIONS,
  RING_ORDER,
  SPELL_DEFINITIONS,
  SPELL_ORDER,
  SPELL_SLOT_INT_THRESHOLDS,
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
  getEffectiveWeaponScaling,
  getItemUpgradeLevel,
  getSpellSlotLimit,
  getWeaponBaseAttack,
  getWeaponInfusion,
  isArmorOverencumbered,
  meetsRangedRequirements,
  meetsSpellRequirements,
  meetsWeaponRequirements,
  syncEquippedSpells,
} from '../game/rules';
import {
  ArmorId,
  BossAshId,
  InspectItemId,
  InventoryState,
  InventoryTab,
  RangedWeaponId,
  RingId,
  SpellId,
  UpgradeMaterialId,
  WeaponId,
} from '../game/types';
import { ItemPreviewCanvas } from './ItemPreviewCanvas';

interface InventoryModalProps {
  inventory: InventoryState;
  onEquipWeapon: (weaponId: WeaponId) => boolean;
  onEquipRanged: (rangedId: RangedWeaponId) => boolean;
  onEquipArmor: (armorId: ArmorId) => boolean;
  onEquipRing: (ringId: RingId, slotIndex: 0 | 1) => boolean;
  onUnequipRing: (slotIndex: 0 | 1) => boolean;
  onEquipSpell: (spellId: SpellId) => boolean;
  onUnequipSpell?: (spellId: SpellId) => boolean;
  onConsumeBossAsh: (ashId: BossAshId) => boolean;
  hasNgocBoiTranSon?: boolean;
  hasKhacMinhRelics?: boolean;
  onClose: () => void;
}

const TABS: { id: InventoryTab; label: string }[] = [
  { id: 'binh_dao', label: 'Binh Đao' },
  { id: 'giap_tru', label: 'Giáp Trụ' },
  { id: 'nhan_bua', label: 'Nhẫn & Bùa' },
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
  return (
    id === 'tan_tro_manh_ba' ||
    id === 'tan_tro_huyet_ma' ||
    id === 'tan_tro_nguu_ma' ||
    id === 'tan_tro_thuy_tinh' ||
    id === 'tan_tro_moc_vuong'
  );
}

function getInspectMeta(itemId: InspectItemId, inventory: InventoryState): ItemInspectMeta {
  if (itemId in WEAPON_DEFINITIONS) {
    const wid = itemId as WeaponId;
    const wdef = WEAPON_DEFINITIONS[wid];
    const wLv = getItemUpgradeLevel(inventory, wid);
    const effScale = getEffectiveWeaponScaling(wid, wLv, getWeaponInfusion(inventory, wid));
    const baseAtk = getWeaponBaseAttack(wid, wLv);
    const isEquipped = (inventory.equippedWeapon ?? 'huyet_linh_dao') === wid;
    const req = meetsWeaponRequirements(wid, inventory.attributes);
    const reqText = `YC SM ${req.reqStr}/KL ${req.reqDex}${req.reqInt > 10 ? `/LC ${req.reqInt}` : ''}`;
    const scaleText = `SM ${effScale.scaleStr}/KL ${effScale.scaleDex}${effScale.scaleInt !== '-' ? `/LC ${effScale.scaleInt}` : ''}`;
    return {
      title: `${wdef.name}${wLv > 0 ? ` +${wLv}` : ''}`,
      category: `${wdef.weaponClass}${wdef.archetypeLabel ? ` · ${wdef.archetypeLabel}` : ''} · Công ${baseAtk} · ${reqText} · Cộng hưởng ${scaleText}${isEquipped ? ' · Đang Trang Bị' : ''}${!req.ok ? ' · Chưa Đủ Tư Chất — Uy Lực Suy Giảm Nghiêm Trọng' : ''}`,
      lore: wdef.lore,
      accentClass:
        wid === 'thien_thanh_phap_kiem'
          ? 'text-[#7dd3fc]'
          : wid === 'muoi_dong_vong_tinh'
            ? 'text-[#72f2c8]'
            : wid === 'than_kich_tran_thuy'
              ? 'text-[#67e8f9]'
              : wid === 'song_phu_loi_nguc'
                ? 'text-[#d8b4fe]'
                : wid === 'truong_thuong_thiet_hoa'
                  ? 'text-[#fb923c]'
                  : wid === 'huyet_nha_dao'
                    ? 'text-[#ff7866]'
                    : wid === 'huyet_linh_dao'
                      ? 'text-[#ff8f8f]'
                      : 'text-[#f5d590]',
    };
  }
  if (itemId in RANGED_WEAPON_DEFINITIONS) {
    const rid = itemId as RangedWeaponId;
    const rdef = RANGED_WEAPON_DEFINITIONS[rid];
    const isEquipped =
      (inventory.equippedRanged ?? (inventory.hasSungHoaMai ? 'sung_hoa_mai' : null)) === rid;
    const meetsReq = meetsRangedRequirements(rid, inventory.attributes);
    return {
      title: rdef.name,
      category: `${rdef.weaponClass} · ${rdef.canGunParry ? 'Phản Đòn Chớp Nhoáng' : 'Không Thể Phản Đòn · Hỏa Lực Mạnh'} · ${rdef.manaCost} Linh Lực${isEquipped ? ' · Đang Trang Bị' : ''}${!meetsReq ? ' · Thiếu Căn Cơ' : ''}`,
      lore: rdef.lore,
      accentClass: rdef.canGunParry ? 'text-[#ffd082]' : 'text-[#ffaa72]',
    };
  }
  if (itemId in ARMOR_DEFINITIONS) {
    const aid = itemId as ArmorId;
    const def = ARMOR_DEFINITIONS[aid];
    const owned = inventory.ownedArmors.includes(aid);
    const isEquipped = inventory.equippedArmor === aid;
    const aLv = owned ? getItemUpgradeLevel(inventory, aid) : 0;
    const overencumbered = isArmorOverencumbered(aid, inventory.attributes.endurance);
    return {
      title: `${def.name}${aLv > 0 ? ` +${aLv}` : ''}`,
      category: `${def.weightClass} · YC Bền Bỉ ${def.enduranceRequired}${isEquipped ? (overencumbered ? ' · Đang Mặc (Quá Tải)' : ' · Đang Mặc') : owned ? ' · Đã Sở Hữu' : ''}`,
      lore: `${def.description} ${def.lore}`,
      accentClass:
        aid === 'giap_vay_giao_long' || aid === 'long_vuong_thuy_cung_giap'
          ? 'text-[#67e8f9]'
          : aid === 'thach_cam_nhac_su_bao' || aid === 'y_phuc_manh_ba'
            ? 'text-[#6ef0db]'
            : aid === 'huyet_ma_chien_giap' || aid === 'giap_cam_ve_thiet_hoa'
              ? 'text-[#ff7866]'
              : aid === 'ho_phap_nam_thien_giap'
                ? 'text-[#d8b4fe]'
                : aid === 'chien_giap_do_doc_hac_thuy'
                  ? 'text-[#7dd3fc]'
                  : aid === 'giap_sat_tran_nam' || aid === 'giap_sat_tuan_dinh_hau_le'
                    ? 'text-[#b8d4f2]'
                    : aid === 'trong_giap_ho_ve_den_tan'
                      ? 'text-[#f5c762]'
                      : aid === 'giap_da_tho_san_nui_tan'
                        ? 'text-[#c9e69e]'
                        : 'text-[#f2dfc2]',
    };
  }
  if (itemId in RING_DEFINITIONS) {
    const rid = itemId as RingId;
    const rdef = RING_DEFINITIONS[rid];
    const eqIdx = (inventory.equippedRings ?? [null, null]).indexOf(rid);
    const owned = (inventory.ownedRings ?? []).includes(rid);
    return {
      title: rdef.name,
      category: `Nhẫn & Bùa Hộ Mệnh · ${rdef.shortEffect}${eqIdx >= 0 ? ` · Đang Đeo (Ô ${eqIdx + 1})` : owned ? ' · Đã Sở Hữu' : ''}`,
      lore: rdef.lore,
      accentClass:
        rid === 'thuy_hanh_phu' || rid === 'ngoc_boi_long_vuong'
          ? 'text-[#72f2e0]'
          : rid === 'an_do_doc_tram_thuy'
            ? 'text-[#9ce0ad]'
            : rid === 'nhan_hut_hon_bach_ngoc'
              ? 'text-[#e2f5ec]'
              : 'text-[#f5c762]',
    };
  }
  switch (itemId) {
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
    case 'hoa_u_lan':
    case 'thuy_lien_den':
    case 're_da_ngan_nam':
    case 'suong_mu_thao':
    case 'huyet_duong_xi': {
      const def = HERB_DEFINITIONS[itemId];
      const count = inventory.herbs[itemId] ?? 0;
      const steeped = inventory.steepedHerbs.includes(itemId);
      return {
        title: def.name,
        category: `Thảo Dược Luyện Đan · Sở hữu: x${count}${steeped ? ' (Đang ngâm)' : ''}`,
        lore: def.description,
        accentClass:
          itemId === 'hoa_u_lan' || itemId === 'suong_mu_thao'
            ? 'text-[#9ce0ff]'
            : itemId === 'thuy_lien_den'
              ? 'text-[#6bf5db]'
              : itemId === 're_da_ngan_nam'
                ? 'text-[#f5c762]'
                : itemId === 'huyet_duong_xi'
                  ? 'text-[#ff7a66]'
                  : 'text-[#f2e2c9]',
      };
    }
    case 'dan_hoan_hoi_khi':
    case 'bot_tro_ho_than':
    case 'huyet_dan_cap_toc':
    case 'linh_tuc_dan':
    case 'dan_giai_doc_hac_thuy':
    case 'linh_dan_cuong_can':
    case 'tu_linh_dan':
    case 'huyet_khi_tan':
    case 'thanh_tam_dan':
    case 'ho_mach_dan': {
      const def = CONSUMABLE_DEFINITIONS[itemId];
      const qty = inventory.consumables[itemId] ?? 0;
      return {
        title: def.name,
        category: `Đan Dược Bỏ Túi · [1] Dùng / [2] Đổi · Sở hữu: x${qty}`,
        lore: def.description,
        accentClass:
          itemId === 'dan_giai_doc_hac_thuy' || itemId === 'thanh_tam_dan'
            ? 'text-[#7ef2e2]'
            : itemId === 'linh_tuc_dan' || itemId === 'tu_linh_dan'
              ? 'text-[#9ce0ff]'
              : itemId === 'linh_dan_cuong_can' || itemId === 'ho_mach_dan'
                ? 'text-[#f5c762]'
                : itemId === 'huyet_khi_tan'
                  ? 'text-[#ff7a66]'
                  : 'text-[#9ce0ad]',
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
    case 'manh_bau_ruou': {
      const def = GOURD_UPGRADE_ITEM_DEFINITIONS.manh_bau_ruou;
      const qty = inventory.manhBauRuou ?? 0;
      return {
        title: def.name,
        category: `Pháp Bảo Bình Hồ Lô · Sở hữu: x${qty}`,
        lore: `${def.description} ${def.lore}`,
        accentClass: 'text-[#f5c762]',
      };
    }
    case 'hat_giong_co_thu': {
      const def = GOURD_UPGRADE_ITEM_DEFINITIONS.hat_giong_co_thu;
      const qty = inventory.hatGiongCoThu ?? 0;
      return {
        title: def.name,
        category: `Linh Mộc Bình Hồ Lô · Sở hữu: x${qty}`,
        lore: `${def.description} ${def.lore}`,
        accentClass: 'text-[#6ee7b7]',
      };
    }
    case 'than_thiet':
    case 'khoi_than_thiet_lon':
    case 'manh_than_thiet_co':
    case 'than_thiet_nguyen_khoi':
    case 'than_hong_ngan_nam': {
      const mdef = UPGRADE_MATERIAL_DEFINITIONS[itemId];
      const qty =
        inventory.upgradeMaterials?.[itemId] ??
        (itemId === 'than_thiet' ? inventory.thanThiet : 0);
      return {
        title: mdef.name,
        category: `${mdef.tierLabel} · Sở hữu: x${qty}`,
        lore: mdef.description,
        accentClass:
          itemId === 'than_hong_ngan_nam'
            ? 'text-[#ff8754]'
            : itemId === 'than_thiet_nguyen_khoi'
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
    case 'bi_kip_ngam_ruou_am_ty':
    case 'bi_kip_giai_doc_hac_thuy': {
      const rdef = RECIPE_DEFINITIONS[itemId];
      return {
        title: rdef.name,
        category: 'Cuộn Công Thức Cổ · Đã Khai Mở',
        lore: rdef.description,
        accentClass: itemId === 'bi_kip_giai_doc_hac_thuy' ? 'text-[#7ef2e2]' : 'text-[#f5d590]',
      };
    }
    case 'vong_cuong_huyet_ma':
      return {
        title: 'Vòng Cương Huyết Mã',
        category: 'Di Vật Nhiệm Vụ · x1',
        lore: 'Chiếc vòng cương sắt đen cháy xém còn âm ỉ huyết hỏa từ chiến mã bất tử. Mang nó trở lại cho vị kỵ sĩ vô danh để chấm dứt lời nguyền bất diệt nơi vực sâu.',
        accentClass: 'text-[#ff7e66]',
      };
    case 'ngoc_boi_tran_son':
      return {
        title: 'Ngọc Bội Trấn Sơn',
        category: 'Di Vật Nhiệm Vụ · x1',
        lore: 'Ngọc bội khắc ấn Sơn Thánh Tản Viên ấm tựa nắng sớm, dù vùi giữa tro tàn rừng thiêng vẫn tỏa ra luồng thanh khí xua tan tà hỏa. Hãy mang trả lại cho Người Canh Miếu Hấp Hối nơi Miếu Thần Bị Thiêu Rụi.',
        accentClass: 'text-[#6ee7b7]',
      };
    case 'binh_dan_sa_tran_hoa':
      return {
        title: 'Bình Đan Sa Trấn Hỏa',
        category: 'Di Vật Nhiệm Vụ · x1',
        lore: 'Bình sứ lam đựng bột đan sa luyện cùng sương đỉnh núi Tản, do Đạo Sĩ Khắc Minh giữ chặt trong lòng tới tận hơi thở cuối cùng nơi hầm mộ cổ. Hãy mang về trao lại cho sư muội Bảo Quyên đang trú trên mái miếu cổ Rừng Thiêng.',
        accentClass: 'text-[#7dd3fc]',
      };
    case 'thu_tuyet_menh_khac_minh':
      return {
        title: 'Thư Tuyệt Mệnh của Khắc Minh',
        category: 'Di Vật Nhiệm Vụ · x1',
        lore: 'Mảnh lụa vàng loang vết máu khô cùng tro tàn, nét chữ run rẩy căn dặn sư muội Bảo Quyên chớ quay lại hầm tro mà hãy trở về Đền Tản Viên giữ lấy mạch đạo môn thanh tĩnh.',
        accentClass: 'text-[#fde68a]',
      };
    case 'linh_chau_hoan_cot':
      return {
        title: LINH_CHAU_HOAN_COT_DEFINITION.name,
        category: `Kỳ Vật Tẩy Tủy · Sở hữu: x${inventory.linhChauHoanCot ?? 0} · Dùng tại Nữ Đạo Sĩ Bảo Quyên`,
        lore: LINH_CHAU_HOAN_COT_DEFINITION.lore,
        accentClass: 'text-[#5eead4]',
      };
    case 'manh_khac_phu':
      return {
        title: MANH_KHAC_PHU_DEFINITION.name,
        category: `Kỳ Vật Khai Ấn · Sở hữu: x${inventory.manhKhacPhu ?? 0} · Mở Rộng Ô Phép Thuật`,
        lore: MANH_KHAC_PHU_DEFINITION.lore,
        accentClass: 'text-[#fde68a]',
      };
    case 'bua_hoa_nguc':
    case 'liet_hoa_bao_phu':
    case 'kim_cang_phu':
    case 'than_hanh_phu':
    case 'tran_ta_chu':
    case 'thach_cam_chan_hon':
    case 'thanh_tam_tinh_thuy':
    case 'thanh_tam_tinh_hoa_chu':
    case 'thiet_bo_sam_phu':
    case 'hoa_vu_ho_than_chu':
    case 'bua_vong_tinh':
    case 'hoa_nguc_xung_kich':
    case 'thien_loi_giang_the':
    case 'thuy_long_cuong_no': {
      const sdef = SPELL_DEFINITIONS[itemId];
      const isActive = inventory.equippedSpell === itemId;
      const inSlot = (inventory.equippedSpells ?? []).includes(itemId);
      const spellReq = meetsSpellRequirements(itemId, inventory.attributes);
      const reqLabel =
        sdef.reqInt > 0
          ? `YC Linh Căn ${sdef.reqInt}${spellReq.ok ? '' : ' (Chưa Đủ Linh Căn)'}`
          : 'Không Yêu Cầu Linh Căn';
      return {
        title: sdef.name,
        category: `${sdef.school} · ${reqLabel}${isActive ? ' · Đang Chọn [3]' : inSlot ? ' · Đã Gắn Ô Phép' : ''}`,
        lore: sdef.lore,
        accentClass:
          itemId === 'kim_cang_phu' || itemId === 'thiet_bo_sam_phu'
            ? 'text-[#f5c762]'
            : itemId === 'than_hanh_phu' || itemId === 'bua_vong_tinh' || itemId === 'thach_cam_chan_hon'
              ? 'text-[#72f2c8]'
              : itemId === 'tran_ta_chu'
                ? 'text-[#f87171]'
                : itemId === 'thuy_long_cuong_no' ||
                    itemId === 'thanh_tam_tinh_thuy' ||
                    itemId === 'thanh_tam_tinh_hoa_chu'
                  ? 'text-[#67e8f9]'
                  : itemId === 'thien_loi_giang_the'
                    ? 'text-[#e9d5ff]'
                    : itemId === 'hoa_nguc_xung_kich' || itemId === 'hoa_vu_ho_than_chu' || itemId === 'liet_hoa_bao_phu'
                      ? 'text-[#ff7a59]'
                      : 'text-[#ff9c54]',
      };
    }
    case 'tan_tro_manh_ba':
    case 'tan_tro_huyet_ma':
    case 'tan_tro_nguu_ma':
    case 'tan_tro_thuy_tinh':
    case 'tan_tro_moc_vuong': {
      const ashDef = BOSS_ASH_DEFINITIONS[itemId];
      const qty = inventory.bossAshes?.[itemId] ?? 0;
      return {
        title: ashDef.name,
        category: `Tàn Tro Linh Hồn Trùm · ${ashDef.flameLabel} · Sở hữu: x${qty}`,
        lore: ashDef.lore,
        accentClass:
          itemId === 'tan_tro_manh_ba'
            ? 'text-[#4ade80]'
            : itemId === 'tan_tro_thuy_tinh'
              ? 'text-[#22d3ee]'
              : itemId === 'tan_tro_moc_vuong'
                ? 'text-[#fb923c]'
                : itemId === 'tan_tro_huyet_ma'
                  ? 'text-[#f87171]'
                  : 'text-[#c084fc]',
      };
    }
    case 'phep_thuat_locked':
    case 'vien_chien_locked':
    default:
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
  onEquipRanged,
  onEquipArmor,
  onEquipRing,
  onUnequipRing,
  onEquipSpell,
  onUnequipSpell,
  onConsumeBossAsh,
  hasNgocBoiTranSon = false,
  hasKhacMinhRelics = false,
  onClose,
}) => {
  const equippedWeaponId: WeaponId = inventory.equippedWeapon ?? 'huyet_linh_dao';
  const equippedWeaponDef = WEAPON_DEFINITIONS[equippedWeaponId];
  const ownedWeaponsList = WEAPON_ORDER.filter((id) =>
    (inventory.ownedWeapons ?? ['huyet_linh_dao']).includes(id),
  );
  const ownedRangedList = RANGED_WEAPON_ORDER.filter((id) =>
    (inventory.ownedRangedWeapons ?? (inventory.hasSungHoaMai ? ['sung_hoa_mai'] : [])).includes(id),
  );
  const equippedRangedId: RangedWeaponId | null =
    inventory.equippedRanged ?? (ownedRangedList[0] ?? null);
  const equippedRangedDef = equippedRangedId ? RANGED_WEAPON_DEFINITIONS[equippedRangedId] : null;
  const ownedSpellsList = SPELL_ORDER.filter(
    (id) =>
      (inventory.ownedSpells ?? (inventory.hasBuaHoaNguc ? ['bua_hoa_nguc'] : [])).includes(id),
  );
  const spellSlotUpgrades = inventory.spellSlotUpgrades ?? 0;
  const spellSlotLimit = getSpellSlotLimit(inventory.attributes.intelligence, spellSlotUpgrades);
  const syncedSpells = syncEquippedSpells({
    ownedSpells: ownedSpellsList,
    equippedSpells: inventory.equippedSpells,
    equippedSpell: inventory.equippedSpell,
    intelligence: inventory.attributes.intelligence,
    spellSlotUpgrades,
  });
  const equippedSpellsList = syncedSpells.equippedSpells;
  const equippedSpellId: SpellId | null = syncedSpells.equippedSpell;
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
  const ownedRingsList = RING_ORDER.filter((id) => (inventory.ownedRings ?? []).includes(id));
  const equippedRingsPair: [RingId | null, RingId | null] = [
    inventory.equippedRings?.[0] ?? null,
    inventory.equippedRings?.[1] ?? null,
  ];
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
      case 'nhan_bua':
        setSelectedItem(
          equippedRingsPair[0] ?? equippedRingsPair[1] ?? ownedRingsList[0] ?? equippedWeaponId,
        );
        break;
      case 'phep_thuat':
        setSelectedItem(equippedSpellId ?? ownedSpellsList[0] ?? equippedWeaponId);
        break;
      case 'vien_chien':
        setSelectedItem(equippedRangedId ?? ownedRangedList[0] ?? equippedWeaponId);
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
        } else if ((inventory.manhBauRuou ?? 0) > 0) {
          setSelectedItem('manh_bau_ruou');
        } else if ((inventory.hatGiongCoThu ?? 0) > 0) {
          setSelectedItem('hat_giong_co_thu');
        } else if (inventory.hasThuyHanhPhu) {
          setSelectedItem('thuy_hanh_phu');
        } else if (inventory.hasAnTinNamThienMon) {
          setSelectedItem('an_tin_nam_thien');
        } else if (hasNgocBoiTranSon) {
          setSelectedItem('ngoc_boi_tran_son');
        } else if (hasKhacMinhRelics) {
          setSelectedItem('binh_dan_sa_tran_hoa');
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
      className="fixed inset-0 z-30 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-[#080607]/84"
      role="dialog"
      aria-modal="true"
      aria-label="Kho Đồ và Trang Bị"
    >
      <div className="w-full max-w-5xl max-h-[96dvh] flex flex-col">
        {/* Top Bamboo Scroll Roller */}
        <div className="bamboo-roller h-3 sm:h-4 w-[102%] -ml-[1%] border border-[#24160b] relative flex items-center justify-between px-3 shrink-0">
          <span className="w-3 h-4 sm:h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
          <span className="w-3 h-4 sm:h-5 bg-[#c9973e] border border-[#24160b]" aria-hidden="true" />
        </div>

        {/* Main Scroll Body */}
        <div className="bamboo-scroll-bg pixel-frame px-3.5 py-3 sm:px-5 sm:py-4 md:px-7 md:py-5 max-h-[86dvh] overflow-y-auto bronze-scroll mobile-modal-scroll">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#59432d] pb-2.5 sm:pb-3 mb-3 sm:mb-4">
            <div className="min-w-0">
              <h2 className="font-display font-bold text-lg sm:text-xl md:text-2xl tracking-[0.1em] text-[#f2e2c9]">
                CUỘN HÀNH TRANG &amp; BINH KHÍ
              </h2>
              <p className="text-[11px] sm:text-xs text-[#b8a285] mt-0.5">
                Chọn bất kỳ trang bị hoặc vật phẩm nào để giám định minh họa chi tiết &amp; tích sử
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] px-4 py-2 bg-[#3d171a] hover:bg-[#572024] border border-[#9e733b] text-xs font-semibold text-[#f5e7d0] cursor-pointer whitespace-nowrap shrink-0"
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
                    {equippedWeaponDef.gripStyle === 'dual_wield'
                      ? `Song thủ cầm ${equippedWeaponDef.name}`
                      : `Cầm ${equippedWeaponDef.name} bằng hai tay`}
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

              {/* Nhẫn & Bùa Hộ Mệnh (2 Ô — Mở khóa khi Trò Chuyện với Lão Tượng Thần) */}
              <div data-testid="inventory-ring-slots">
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#c7b397]">
                    Nhẫn &amp; Bùa Hộ Mệnh (2 Ô)
                  </span>
                  <span className="font-mono-num text-[10px] text-[#e6bc70]">
                    {inventory.ringSlotsUnlocked ? 'Đã Khai Mở' : 'Đang Khóa'}
                  </span>
                </div>
                {!inventory.ringSlotsUnlocked ? (
                  <div className="p-2.5 bg-[#15100d] border border-dashed border-[#5c432c] text-[11px] text-[#b39c80] italic">
                    Chưa Mở Khóa — Hãy Trò Chuyện với Lão Tượng Thần tại Đền Tản Viên
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {([0, 1] as const).map((slotIdx) => {
                      const rid = equippedRingsPair[slotIdx];
                      const rdef = rid ? RING_DEFINITIONS[rid] : null;
                      if (rid && rdef) {
                        return (
                          <div
                            key={slotIdx}
                            onClick={() => setSelectedItem(rid)}
                            className={`p-2 bg-[#231912] border-2 flex flex-col gap-1 cursor-pointer transition-colors ${
                              selectedItem === rid
                                ? 'border-[#f0c259] shadow-[0_0_10px_rgba(240,194,89,0.22)]'
                                : 'border-[#a87c3e] hover:border-[#e6be6c]'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <div className="p-0.5 bg-[#120d0b] border border-[#8f6835] shrink-0">
                                <ItemPreviewCanvas itemId={rid} size={28} />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-1">
                                  <span
                                    className="text-[11px] font-bold truncate"
                                    style={{ color: rdef.accent }}
                                  >
                                    {rdef.name}
                                  </span>
                                </div>
                                <div className="text-[9px] text-[#d6c2a8] truncate">
                                  {rdef.shortEffect}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between pt-1 border-t border-[#3b2c20]">
                              <span className="font-mono-num text-[9px] text-[#cbb89e]">
                                Ô {slotIdx + 1}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onUnequipRing(slotIdx);
                                }}
                                className="px-1.5 py-0.5 bg-[#2e1615] hover:bg-[#4a211f] border border-[#8c4b43] text-[9px] font-semibold text-[#f0bbb4] cursor-pointer"
                              >
                                Tháo
                              </button>
                            </div>
                          </div>
                        );
                      }
                      return (
                        <button
                          key={slotIdx}
                          type="button"
                          onClick={() => handleTabChange('nhan_bua')}
                          className="text-left p-2.5 bg-[#17120f] border border-dashed border-[#5c4532] hover:border-[#a87c3e] flex flex-col justify-center cursor-pointer transition-colors"
                        >
                          <span className="text-[11px] text-[#9c8770]">
                            Ô Nhẫn {slotIdx + 1} — Trống
                          </span>
                          <span className="text-[10px] text-[#756452]">Bấm để chọn Nhẫn &amp; Bùa</span>
                        </button>
                      );
                    })}
                  </div>
                )}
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

              {/* Ô Phép Thuật (Mở khóa theo Linh Căn & Mảnh Khắc Phù: 1..8 Ô) & Viễn Chiến */}
              <div>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#c7b397]">
                    Ô Phép Thuật ({equippedSpellsList.length}/{spellSlotLimit} · Linh Căn {inventory.attributes.intelligence})
                  </span>
                  <span className="font-mono-num text-[10px] text-[#ffbc80]">
                    [3] Dùng · [4] Đổi
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {Array.from({ length: MAX_SPELL_SLOTS }).map((_, slotIdx) => {
                    const isUnlocked = slotIdx < spellSlotLimit;
                    const sid = equippedSpellsList[slotIdx] ?? null;
                    const sdef = sid ? SPELL_DEFINITIONS[sid] : null;
                    const isActive = sid !== null && sid === equippedSpellId;
                    const reqMet = sid ? meetsSpellRequirements(sid, inventory.attributes).ok : true;
                    const reqInt = SPELL_SLOT_INT_THRESHOLDS[slotIdx - 1] ?? 40;
                    if (sid && sdef) {
                      return (
                        <button
                          key={slotIdx}
                          type="button"
                          onClick={() => setSelectedItem(sid)}
                          className={`text-left p-1.5 bg-[#2a1510] border-2 flex flex-col gap-0.5 cursor-pointer transition-colors ${
                            selectedItem === sid
                              ? 'border-[#f0c259] shadow-[0_0_10px_rgba(240,194,89,0.22)]'
                              : !reqMet
                                ? 'border-[#dc2626] hover:border-[#f87171]'
                                : isActive
                                  ? 'border-[#d95b2b] hover:border-[#ff8c42]'
                                  : 'border-[#7a4228] hover:border-[#c9733e]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span
                              className="text-[10px] font-bold truncate"
                              style={{ color: reqMet ? sdef.accent : '#ff6b6b' }}
                            >
                              {sdef.name}
                            </span>
                            <span className="font-mono-num text-[9px] text-[#ffe08a] shrink-0">
                              {isActive ? '[3]' : `Ô ${slotIdx + 1}`}
                            </span>
                          </div>
                          <span
                            className={`text-[9px] truncate ${
                              reqMet ? 'text-[#d6b89e]' : 'text-[#ff6b6b] font-semibold'
                            }`}
                          >
                            {reqMet ? `${sdef.manaCost} Linh Lực` : `Thiếu LC (${sdef.reqInt})`}
                          </span>
                        </button>
                      );
                    }
                    if (isUnlocked) {
                      return (
                        <div
                          key={slotIdx}
                          className="p-1.5 bg-[#17120f] border border-dashed border-[#5c4532] flex flex-col justify-center"
                        >
                          <span className="text-[10px] text-[#9c8770]">Ô {slotIdx + 1} · Trống</span>
                          <span className="text-[9px] text-[#756452]">Đã mở khóa</span>
                        </div>
                      );
                    }
                    return (
                      <div
                        key={slotIdx}
                        className="p-1.5 bg-[#120e0d] border border-dashed border-[#382b24] flex flex-col justify-center opacity-75"
                      >
                        <span className="text-[10px] text-[#6e5f54]">Ô {slotIdx + 1} · Khóa</span>
                        <span className="font-mono-num text-[9px] text-[#7d97b8]">
                          Cần LC {reqInt}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Viễn Chiến (Súng Hỏa Mai / Cung / Hỏa Mai Lớn) */}
                <div className="mt-2.5">
                  {equippedRangedId && equippedRangedDef ? (
                    <button
                      type="button"
                      onClick={() => setSelectedItem(equippedRangedId)}
                      className={`w-full text-left p-2.5 bg-[#241911] border-2 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        selectedItem === equippedRangedId
                          ? 'border-[#f0c259] shadow-[0_0_12px_rgba(240,194,89,0.22)]'
                          : 'border-[#c48d3b] hover:border-[#f0c259]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#ffd27d] truncate">
                          {equippedRangedDef.name}
                        </div>
                        <div className="text-[10px] text-[#c7b397] truncate">
                          {equippedRangedDef.canGunParry
                            ? 'Phản Đòn Chớp Nhoáng'
                            : 'Không Phản Đòn · Hỏa Lực Mạnh'}{' '}
                          · {equippedRangedDef.manaCost} Linh Lực
                        </div>
                      </div>
                      <span className="font-mono-num text-[10px] text-[#f5e2ba] shrink-0">
                        [Ctrl+Chuột Phải / Q]
                      </span>
                    </button>
                  ) : (
                    <div className="p-2 bg-[#17120f] border border-dashed border-[#4d3c2d] flex items-center justify-between">
                      <span className="text-xs text-[#7d6c5a]">Viễn Chiến — Trống</span>
                      <span className="text-[11px] text-[#665748]">Chưa trang bị</span>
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
                      const effScale = getEffectiveWeaponScaling(
                        wid,
                        widLevel,
                        getWeaponInfusion(inventory, wid),
                      );
                      const baseAtk = getWeaponBaseAttack(wid, widLevel);
                      const req = meetsWeaponRequirements(wid, inventory.attributes);
                      const strOk = inventory.attributes.strength >= req.reqStr;
                      const dexOk = inventory.attributes.dexterity >= req.reqDex;
                      const intOk = inventory.attributes.intelligence >= req.reqInt;
                      return (
                        <div
                          key={wid}
                          onClick={() => setSelectedItem(wid)}
                          className={`w-full text-left p-3 bg-[#1a1310] border cursor-pointer transition-colors ${
                            isSelected
                              ? 'border-[#f0c259]'
                              : !req.ok
                                ? 'border-[#8a2e34] hover:border-[#cf3a44]'
                                : 'border-[#634832] hover:border-[#9e733b]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 border-b border-[#3d2d21] pb-2 mb-2">
                            <div className="flex items-start gap-2.5 min-w-0">
                              <div className="p-0.5 bg-[#120d0b] border border-[#7a5b38] shrink-0">
                                <ItemPreviewCanvas itemId={wid} size={42} itemLevel={widLevel} />
                              </div>
                              <div className="min-w-0">
                                <h4
                                  className="font-display font-bold text-sm sm:text-base truncate"
                                  style={{ color: wdef.accent }}
                                >
                                  {wdef.name}
                                  {widLevel > 0 ? ` +${widLevel}` : ''}
                                </h4>
                                <p className="text-[11px] text-[#c7a879] mt-0.5">
                                  {wdef.weaponClass} · {wdef.description}
                                </p>
                                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] font-mono-num mt-0.5">
                                  <span className="text-[#f5d590] font-semibold">
                                    Công: {baseAtk}
                                  </span>
                                  <span className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[#bfa98c]">Yêu cầu:</span>
                                    <span className={strOk ? 'text-[#bfa98c]' : 'text-[#ff5964] font-bold'}>
                                      Sức Mạnh {req.reqStr}
                                    </span>
                                    <span className="text-[#6e5a47]">·</span>
                                    <span className={dexOk ? 'text-[#bfa98c]' : 'text-[#ff5964] font-bold'}>
                                      Khéo Léo {req.reqDex}
                                    </span>
                                    {req.reqInt > 10 && (
                                      <>
                                        <span className="text-[#6e5a47]">·</span>
                                        <span className={intOk ? 'text-[#bfa98c]' : 'text-[#ff5964] font-bold'}>
                                          Linh Căn {req.reqInt}
                                        </span>
                                      </>
                                    )}
                                  </span>
                                  <span className="text-[#e6bc70]">
                                    Cộng hưởng: SM {effScale.scaleStr} / KL {effScale.scaleDex}
                                    {effScale.scaleInt !== '-' ? ` / LC ${effScale.scaleInt}` : ''}
                                  </span>
                                </div>
                                {!req.ok && (
                                  <div className="mt-1 inline-block px-2 py-0.5 bg-[#361014] border border-[#cf3a44] text-[10px] font-semibold text-[#ff7a82]">
                                    Chưa Đủ Tư Chất — Uy Lực Suy Giảm Nghiêm Trọng
                                  </div>
                                )}
                              </div>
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
                            <div className="flex items-start gap-2.5 min-w-0">
                              <div className="p-0.5 bg-[#120d0b] border border-[#7a5b38] shrink-0">
                                <ItemPreviewCanvas itemId={armorId} size={42} itemLevel={thisArmorLevel} />
                              </div>
                              <div className="min-w-0">
                                <h4 className="font-display font-bold text-sm text-[#f0e0c6]">
                                  {def.name}
                                  {thisArmorLevel > 0 ? ` +${thisArmorLevel}` : ''}
                                </h4>
                                <p className="text-[11px] text-[#c7a879] mt-0.5 leading-snug">
                                  {def.weightClass} · {def.description}
                                  {!meetsEndurance && (
                                    <span className="text-[#ff9466]"> · Trọng Giáp Nặng</span>
                                  )}
                                </p>
                              </div>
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

                {activeTab === 'nhan_bua' && (
                  <div className="flex flex-col gap-2.5" data-testid="inventory-rings-tab">
                    {!inventory.ringSlotsUnlocked && (
                      <div className="px-3 py-2.5 bg-[#261610] border border-[#c98b32] text-xs text-[#ffe0a3]">
                        Chưa Mở Khóa — Hãy Trò Chuyện với Lão Tượng Thần tại Đền Tản Viên để nhận tráp đồng cổ mở khóa 2 Ô Nhẫn &amp; Bùa Hộ Mệnh.
                      </div>
                    )}
                    {ownedRingsList.length > 0 ? (
                      ownedRingsList.map((rid) => {
                        const rdef = RING_DEFINITIONS[rid];
                        const isSelected = selectedItem === rid;
                        const eqSlot = equippedRingsPair.indexOf(rid);
                        return (
                          <div
                            key={rid}
                            onClick={() => setSelectedItem(rid)}
                            className={`w-full text-left p-3 bg-[#1a1310] border cursor-pointer transition-colors ${
                              isSelected
                                ? 'border-[#f0c259]'
                                : eqSlot >= 0
                                  ? 'border-[#b58742] hover:border-[#e6be6c]'
                                  : 'border-[#634832] hover:border-[#9e733b]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3 border-b border-[#3d2d21] pb-2 mb-2">
                              <div className="flex items-start gap-2.5 min-w-0">
                                <div className="p-0.5 bg-[#120d0b] border border-[#9e733b] shrink-0">
                                  <ItemPreviewCanvas itemId={rid} size={42} />
                                </div>
                                <div className="min-w-0">
                                  <h4
                                    className="font-display font-bold text-sm truncate"
                                    style={{ color: rdef.accent }}
                                  >
                                    {rdef.name}
                                  </h4>
                                  <p className="text-[11px] font-semibold text-[#ffe8b3] mt-0.5">
                                    {rdef.shortEffect}
                                  </p>
                                  <p className="text-[10px] text-[#a8947d] mt-0.5">
                                    Nguồn: {rdef.sourceLabel}
                                  </p>
                                </div>
                              </div>
                              <div className="flex flex-wrap items-center justify-end gap-1.5 shrink-0">
                                {eqSlot >= 0 ? (
                                  <>
                                    <span className="font-mono-num text-[11px] font-bold text-[#f5c762]">
                                      Đang Đeo (Ô {eqSlot + 1})
                                    </span>
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        onUnequipRing(eqSlot as 0 | 1);
                                      }}
                                      className="px-2 py-1 bg-[#291514] hover:bg-[#42201e] border border-[#804840] text-[11px] font-semibold text-[#e6b3ad] cursor-pointer"
                                    >
                                      Tháo
                                    </button>
                                  </>
                                ) : (
                                  <>
                                    <button
                                      type="button"
                                      disabled={!inventory.ringSlotsUnlocked}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedItem(rid);
                                        onEquipRing(rid, 0);
                                      }}
                                      className={`px-2.5 py-1 border text-[11px] font-display font-bold transition-colors ${
                                        inventory.ringSlotsUnlocked
                                          ? 'bg-[#6e4a20] hover:bg-[#8a5d29] border-[#e0b865] text-[#fff6e3] cursor-pointer'
                                          : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                                      }`}
                                    >
                                      Đeo Ô 1
                                    </button>
                                    <button
                                      type="button"
                                      disabled={!inventory.ringSlotsUnlocked}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedItem(rid);
                                        onEquipRing(rid, 1);
                                      }}
                                      className={`px-2.5 py-1 border text-[11px] font-display font-bold transition-colors ${
                                        inventory.ringSlotsUnlocked
                                          ? 'bg-[#543717] hover:bg-[#754d21] border-[#cfa353] text-[#fff0d1] cursor-pointer'
                                          : 'bg-[#14100e] border-[#3d3026] text-[#706154] cursor-not-allowed'
                                      }`}
                                    >
                                      Đeo Ô 2
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-[#cfc0ab] italic leading-relaxed">
                              {rdef.lore}
                            </p>
                          </div>
                        );
                      })
                    ) : (
                      <div className="w-full p-5 bg-[#161110] border border-[#3d2f24] text-center">
                        <p className="text-xs text-[#a8947d] italic">
                          Chưa sở hữu Nhẫn hoặc Bùa Hộ Mệnh nào. Hãy trò chuyện với Lão Tượng Thần tại Đền Tản Viên hoặc khám phá các rương cổ Hồi II.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'phep_thuat' && (
                  ownedSpellsList.length > 0 ? (
                    <div className="flex flex-col gap-2.5">
                      <div className="px-3 py-2 bg-[#16100e] border border-[#61422e] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <span className="text-[#e6cfa8]">
                          Ô Phép Thuật:{' '}
                          <strong className="font-mono-num text-[#ffd27d]">
                            {equippedSpellsList.length}/{spellSlotLimit}
                          </strong>{' '}
                          (Linh Căn {inventory.attributes.intelligence})
                        </span>
                        <span className="font-mono-num text-[#9ac8f0]">
                          Mốc LC: 14→2 · 18→3 · 22→4 · 26→5 · 30→6 · 35→7 · 40→8 Ô
                        </span>
                      </div>
                      {ownedSpellsList.map((sid) => {
                        const sdef = SPELL_DEFINITIONS[sid];
                        const isSelected = selectedItem === sid;
                        const isActive = equippedSpellId === sid;
                        const inSlot = equippedSpellsList.includes(sid);
                        const slotNum = equippedSpellsList.indexOf(sid) + 1;
                        const spellReq = meetsSpellRequirements(sid, inventory.attributes);
                        return (
                          <div
                            key={sid}
                            onClick={() => setSelectedItem(sid)}
                            className={`w-full text-left p-3.5 bg-[#21130e] border cursor-pointer transition-colors ${
                              isSelected
                                ? 'border-[#f0c259]'
                                : !spellReq.ok
                                  ? 'border-[#b91c1c] hover:border-[#ef4444]'
                                  : inSlot
                                    ? 'border-[#c46431] hover:border-[#ff8c42]'
                                    : 'border-[#61402e] hover:border-[#b86f3e]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4 border-b border-[#4a2b1d] pb-2 mb-2">
                              <div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <h4
                                    className="font-display font-bold text-base"
                                    style={{ color: sdef.accent }}
                                  >
                                    {sdef.name}
                                  </h4>
                                  {sdef.reqInt > 0 && (
                                    <span
                                      className={`font-mono-num text-[11px] font-bold ${
                                        spellReq.ok ? 'text-[#9ce0ad]' : 'text-[#ff6b6b]'
                                      }`}
                                    >
                                      {spellReq.ok
                                        ? `YC Linh Căn ${sdef.reqInt}`
                                        : `Chưa Đủ Linh Căn (${inventory.attributes.intelligence}/${sdef.reqInt})`}
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-[#d6b28e] mt-0.5">
                                  {sdef.school} · {sdef.description} ·{' '}
                                  <span className="font-mono-num text-[#ffe08a]">[3] Thi Triển</span>
                                </p>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {isActive ? (
                                  <span className="font-mono-num text-xs font-bold text-[#f5c762]">
                                    Đang Chọn (Ô {slotNum})
                                  </span>
                                ) : inSlot ? (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedItem(sid);
                                      onEquipSpell(sid);
                                    }}
                                    className="px-2.5 py-1 bg-[#4f2f18] hover:bg-[#6e4120] border border-[#d4a248] text-xs font-display font-bold text-[#ffe9b5] transition-colors cursor-pointer"
                                  >
                                    Chọn Dùng (Ô {slotNum})
                                  </button>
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
                                    {equippedSpellsList.length < spellSlotLimit
                                      ? 'Gắn Ô Phép'
                                      : 'Thay Phép Hiện Tại'}
                                  </button>
                                )}
                                {inSlot && equippedSpellsList.length > 1 && onUnequipSpell && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onUnequipSpell(sid);
                                    }}
                                    className="px-2 py-1 bg-[#291514] hover:bg-[#42201e] border border-[#804840] text-[11px] font-semibold text-[#e6b3ad] cursor-pointer"
                                  >
                                    Tháo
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
                  ownedRangedList.length > 0 ? (
                    <div className="flex flex-col gap-2.5">
                      {ownedRangedList.map((rid) => {
                        const rdef = RANGED_WEAPON_DEFINITIONS[rid];
                        const isSelected = selectedItem === rid;
                        const isEquipped = equippedRangedId === rid;
                        const meetsReq = meetsRangedRequirements(rid, inventory.attributes);
                        return (
                          <div
                            key={rid}
                            onClick={() => setSelectedItem(rid)}
                            className={`w-full text-left p-3 bg-[#1c1510] border cursor-pointer transition-colors ${
                              isSelected
                                ? 'border-[#f0c259]'
                                : 'border-[#9e733b] hover:border-[#d9a74a]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3 border-b border-[#3d2d21] pb-2 mb-2">
                              <div className="flex items-start gap-2.5 min-w-0">
                                <div className="p-0.5 bg-[#120d0b] border border-[#9e733b] shrink-0">
                                  <ItemPreviewCanvas itemId={rid} size={44} />
                                </div>
                                <div className="min-w-0">
                                  <h4
                                    className="font-display font-bold text-sm sm:text-base truncate"
                                    style={{ color: rdef.accent }}
                                  >
                                    {rdef.name}
                                  </h4>
                                  <p className="text-[11px] text-[#c7a879] mt-0.5">
                                    {rdef.weaponClass} ·{' '}
                                    <span
                                      className={
                                        rdef.canGunParry
                                          ? 'text-[#9ce0ad] font-bold'
                                          : 'text-[#ff9c78] font-bold'
                                      }
                                    >
                                      {rdef.canGunParry
                                        ? 'Phản Đòn Chớp Nhoáng'
                                        : 'Không Thể Phản Đòn · Hỏa Lực Mạnh'}
                                    </span>
                                  </p>
                                  <div className="flex flex-wrap items-center gap-x-2.5 text-[10px] font-mono-num mt-0.5">
                                    <span className="text-[#9ac8f0]">{rdef.manaCost} Linh Lực</span>
                                    <span className={meetsReq ? 'text-[#bfa98c]' : 'text-[#ff8a7a] font-bold'}>
                                      YC: SM {rdef.reqStr} · KL {rdef.reqDex}
                                      {!meetsReq ? ' (Thiếu căn cơ)' : ''}
                                    </span>
                                    <span className="text-[#ffe08a]">[Ctrl+Chuột Phải / Q]</span>
                                  </div>
                                </div>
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
                                      setSelectedItem(rid);
                                      onEquipRanged(rid);
                                    }}
                                    className="px-3 py-1 bg-[#6e4a20] hover:bg-[#8a5d29] border border-[#e0b865] text-xs font-display font-bold text-[#fff6e3] transition-colors cursor-pointer"
                                  >
                                    Trang Bị
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-xs text-[#cfc0ab] italic leading-relaxed">
                              {rdef.lore}
                            </p>
                          </div>
                        );
                      })}
                    </div>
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
                    (inventory.manhBauRuou ?? 0) === 0 &&
                    (inventory.hatGiongCoThu ?? 0) === 0 &&
                    (inventory.linhChauHoanCot ?? 0) === 0 &&
                    (inventory.manhKhacPhu ?? 0) === 0 &&
                    !inventory.hasThuyHanhPhu &&
                    !inventory.hasLenhBai &&
                    !inventory.hasChiaKhoaCauNaiHa &&
                    !inventory.hasChiaKhoaNamThienMon &&
                    !inventory.hasVongCuongHuyetMa &&
                    !hasNgocBoiTranSon &&
                    !hasKhacMinhRelics &&
                    !inventory.hasAnTinNamThienMon ? (
                      <div className="w-full p-5 bg-[#161110] border border-[#3d2f24] text-center">
                        <p className="text-xs text-[#a8947d] italic">
                          Chưa thu thập vật phẩm quan trọng hay nguyên liệu rèn đúc nào.
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Kỳ Vật Tẩy Tủy & Mở Ô Phép */}
                        {((inventory.linhChauHoanCot ?? 0) > 0 || (inventory.manhKhacPhu ?? 0) > 0) && (
                          <div className="flex flex-col gap-2 pb-1 border-b border-[#345459]">
                            <div className="flex items-center justify-between px-1">
                              <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#5eead4]">
                                Kỳ Vật · Tẩy Tủy &amp; Khai Ấn Phép Thuật
                              </span>
                              <span className="text-[10px] text-[#9ec5cc]">
                                Dùng tại Bảo Quyên / Lư Hương
                              </span>
                            </div>
                            {(inventory.linhChauHoanCot ?? 0) > 0 && (
                              <button
                                type="button"
                                onClick={() => setSelectedItem('linh_chau_hoan_cot')}
                                className={`w-full text-left p-2.5 border cursor-pointer transition-colors ${
                                  selectedItem === 'linh_chau_hoan_cot'
                                    ? 'bg-[#122a2e] border-[#5eead4]'
                                    : 'bg-[#101e21] border-[#3d7c82] hover:border-[#67e8f9]'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="p-0.5 bg-[#0b1314] border border-[#5eead4] shrink-0">
                                    <ItemPreviewCanvas itemId="linh_chau_hoan_cot" size={44} />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                      <h4 className="font-display font-bold text-sm text-[#99f6e4] truncate">
                                        {LINH_CHAU_HOAN_COT_DEFINITION.name}
                                      </h4>
                                      <span className="font-mono-num text-xs font-bold text-[#ccfbf1] shrink-0">
                                        x{inventory.linhChauHoanCot}
                                      </span>
                                    </div>
                                    <p className="text-xs text-[#a9ced4] mt-0.5">
                                      {LINH_CHAU_HOAN_COT_DEFINITION.shortEffect}
                                    </p>
                                  </div>
                                </div>
                              </button>
                            )}
                            {(inventory.manhKhacPhu ?? 0) > 0 && (
                              <button
                                type="button"
                                onClick={() => setSelectedItem('manh_khac_phu')}
                                className={`w-full text-left p-2.5 border cursor-pointer transition-colors ${
                                  selectedItem === 'manh_khac_phu'
                                    ? 'bg-[#2b2012] border-[#fde047]'
                                    : 'bg-[#1f170e] border-[#a87c3e] hover:border-[#f5c762]'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="p-0.5 bg-[#120e0a] border border-[#e6be5c] shrink-0">
                                    <ItemPreviewCanvas itemId="manh_khac_phu" size={44} />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                      <h4 className="font-display font-bold text-sm text-[#fde68a] truncate">
                                        {MANH_KHAC_PHU_DEFINITION.name}
                                      </h4>
                                      <span className="font-mono-num text-xs font-bold text-[#fef3c7] shrink-0">
                                        x{inventory.manhKhacPhu}
                                      </span>
                                    </div>
                                    <p className="text-xs text-[#cbb89e] mt-0.5">
                                      {MANH_KHAC_PHU_DEFINITION.shortEffect}
                                    </p>
                                  </div>
                                </div>
                              </button>
                            )}
                          </div>
                        )}

                        {/* Kỳ Vật — Pháp Bảo Cường Hóa Bình Hồ Lô */}
                        {((inventory.manhBauRuou ?? 0) > 0 || (inventory.hatGiongCoThu ?? 0) > 0) && (
                          <div className="flex flex-col gap-2 pb-1 border-b border-[#4a3625]">
                            <div className="flex items-center justify-between px-1">
                              <span className="text-[11px] font-display font-bold uppercase tracking-[0.14em] text-[#e8c26b]">
                                Kỳ Vật · Pháp Bảo Bình Hồ Lô
                              </span>
                              <span className="text-[10px] text-[#b89f7d]">
                                Hiến tế tại Lư Hương
                              </span>
                            </div>
                            {(inventory.manhBauRuou ?? 0) > 0 && (
                              <button
                                type="button"
                                onClick={() => setSelectedItem('manh_bau_ruou')}
                                className={`w-full text-left p-2.5 border cursor-pointer transition-colors ${
                                  selectedItem === 'manh_bau_ruou'
                                    ? 'bg-[#2b1e13] border-[#f0c259]'
                                    : 'bg-[#1f1610] border-[#a87c3e] hover:border-[#e6be6c]'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="p-0.5 bg-[#120d0b] border border-[#a87c3e] shrink-0">
                                    <ItemPreviewCanvas itemId="manh_bau_ruou" size={44} />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                      <h4 className="font-display font-bold text-sm text-[#f5c762] truncate">
                                        {GOURD_UPGRADE_ITEM_DEFINITIONS.manh_bau_ruou.name}
                                      </h4>
                                      <span className="font-mono-num text-xs font-bold text-[#ffe39c] shrink-0">
                                        x{inventory.manhBauRuou}
                                      </span>
                                    </div>
                                    <p className="text-xs text-[#cbb89e] mt-0.5">
                                      {GOURD_UPGRADE_ITEM_DEFINITIONS.manh_bau_ruou.shortEffect}
                                    </p>
                                  </div>
                                </div>
                              </button>
                            )}

                            {(inventory.hatGiongCoThu ?? 0) > 0 && (
                              <button
                                type="button"
                                onClick={() => setSelectedItem('hat_giong_co_thu')}
                                className={`w-full text-left p-2.5 border cursor-pointer transition-colors ${
                                  selectedItem === 'hat_giong_co_thu'
                                    ? 'bg-[#162921] border-[#6ee7b7]'
                                    : 'bg-[#121f1a] border-[#4ca683] hover:border-[#6ee7b7]'
                                }`}
                              >
                                <div className="flex items-center gap-3">
                                  <div className="p-0.5 bg-[#0e1714] border border-[#4ca683] shrink-0">
                                    <ItemPreviewCanvas itemId="hat_giong_co_thu" size={44} />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-2">
                                      <h4 className="font-display font-bold text-sm text-[#6ee7b7] truncate">
                                        {GOURD_UPGRADE_ITEM_DEFINITIONS.hat_giong_co_thu.name}
                                      </h4>
                                      <span className="font-mono-num text-xs font-bold text-[#bbf7d0] shrink-0">
                                        x{inventory.hatGiongCoThu}
                                      </span>
                                    </div>
                                    <p className="text-xs text-[#b5d6c8] mt-0.5">
                                      {GOURD_UPGRADE_ITEM_DEFINITIONS.hat_giong_co_thu.shortEffect}
                                    </p>
                                  </div>
                                </div>
                              </button>
                            )}
                          </div>
                        )}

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

                        {hasNgocBoiTranSon && (
                          <button
                            type="button"
                            onClick={() => setSelectedItem('ngoc_boi_tran_son')}
                            className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                              selectedItem === 'ngoc_boi_tran_son'
                                ? 'bg-[#132922] border-[#6ee7b7]'
                                : 'bg-[#0f1d18] border-[#34785e] hover:border-[#6ee7b7]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-display font-bold text-sm text-[#6ee7b7]">
                                Ngọc Bội Trấn Sơn
                              </h4>
                              <span className="font-mono-num text-xs text-[#bbf7d0]">x1</span>
                            </div>
                            <p className="text-xs text-[#a9d4c2] mt-1">
                              Mang trả cho Người Canh Miếu Hấp Hối tại Miếu Thần Bị Thiêu Rụi.
                            </p>
                          </button>
                        )}

                        {hasKhacMinhRelics && (
                          <>
                            <button
                              type="button"
                              onClick={() => setSelectedItem('binh_dan_sa_tran_hoa')}
                              className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                                selectedItem === 'binh_dan_sa_tran_hoa'
                                  ? 'bg-[#122635] border-[#7dd3fc]'
                                  : 'bg-[#0e1b26] border-[#38708f] hover:border-[#7dd3fc]'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <h4 className="font-display font-bold text-sm text-[#7dd3fc]">
                                  Bình Đan Sa Trấn Hỏa
                                </h4>
                                <span className="font-mono-num text-xs text-[#bae6fd]">x1</span>
                              </div>
                              <p className="text-xs text-[#a9c8db] mt-1">
                                Di vật của Đạo Sĩ Khắc Minh — mang về trao cho Nữ Đạo Sĩ Bảo Quyên.
                              </p>
                            </button>

                            <button
                              type="button"
                              onClick={() => setSelectedItem('thu_tuyet_menh_khac_minh')}
                              className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                                selectedItem === 'thu_tuyet_menh_khac_minh'
                                  ? 'bg-[#2a2214] border-[#fde68a]'
                                  : 'bg-[#1d1810] border-[#8c703b] hover:border-[#fde68a]'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <h4 className="font-display font-bold text-sm text-[#fde68a]">
                                  Thư Tuyệt Mệnh của Khắc Minh
                                </h4>
                                <span className="font-mono-num text-xs text-[#fef3c7]">x1</span>
                              </div>
                              <p className="text-xs text-[#d1c09b] mt-1">
                                Di thư nhắn gửi sư muội Bảo Quyên đang chờ trên mái miếu cổ Rừng Thiêng.
                              </p>
                            </button>
                          </>
                        )}

                        {inventory.hasThuyHanhPhu && (
                          <button
                            type="button"
                            onClick={() => setSelectedItem('thuy_hanh_phu')}
                            className={`w-full text-left p-3 border cursor-pointer transition-colors ${
                              selectedItem === 'thuy_hanh_phu'
                                ? 'bg-[#17302e] border-[#7ef2e2]'
                                : 'bg-[#122020] border-[#4ca69a] hover:border-[#7ef2e2]'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-display font-bold text-sm text-[#7ef2e2]">
                                Thủy Hành Phù
                              </h4>
                              <span className="font-mono-num text-xs text-[#b8fff4]">
                                Bị Động · x1
                              </span>
                            </div>
                            <p className="text-xs text-[#a9d4ce] mt-1">
                              {RING_DEFINITIONS.thuy_hanh_phu.description}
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
