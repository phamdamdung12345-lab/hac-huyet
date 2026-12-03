import {
  ArmorDefinition,
  ArmorId,
  BossAshDefinition,
  BossAshId,
  BossAshTransmutation,
  ConsumableDefinition,
  ConsumableId,
  HerbDefinition,
  HerbId,
  InfusionEmberDefinition,
  InfusionEmberId,
  RangedWeaponDefinition,
  RangedWeaponId,
  RecipeDefinition,
  RecipeId,
  RingDefinition,
  RingId,
  SpellDefinition,
  SpellId,
  UpgradeMaterialDefinition,
  UpgradeMaterialId,
  WeaponArchetype,
  WeaponAttackMoveSpec,
  WeaponDefinition,
  WeaponId,
  WeaponInfusionDefinition,
  WeaponInfusionId,
} from '../types';

export const GOURD_BUFF_DURATION_SEC = 30;
export const GUN_MANA_COST = 15;
export const GUN_COOLDOWN_SEC = 0.55;
export const GUN_BASE_DAMAGE = 15;

export const ARMOR_DEFINITIONS: Record<ArmorId, ArmorDefinition> = {
  chien_bao_lam_son: {
    id: 'chien_bao_lam_son',
    name: 'Chiến Bào Rách Lam Sơn',
    weightClass: 'Giáp Nhẹ',
    enduranceRequired: 10,
    baseDamageReduction: 0,
    baseMudResistance: 0,
    description: 'Chiến bào vải gai nhuốm tro tàn phương Nam, nhẹ bẫng theo từng bước lướt.',
    lore: 'Chiếc chiến bào vảy cá thấm khói lửa cố quốc, tà áo rách tả tơi sau trăm trận sinh tử. Đường chỉ bạc xưa nay đã phai màu, chỉ còn vương mùi mưa gió biên ải và lời thề chưa dứt của kẻ tử trận.',
  },
  giap_vai_day_hanh_gia: {
    id: 'giap_vai_day_hanh_gia',
    name: 'Giáp Vải Đay Hành Giả',
    weightClass: 'Giáp Nhẹ Linh Hoạt',
    enduranceRequired: 10,
    baseDamageReduction: 0.08,
    baseMudResistance: 0.1,
    staminaRegenBonus: 0.18,
    dodgeDurationMult: 1.22,
    price: 750,
    description:
      'Áo choàng mũ trùm dệt từ sợi đay núi nhuộm nâu đất, che chắn nhẹ nhàng mà giúp hơi thở mau phục hồi và bước lướt né thêm thanh thoát xa rộng.',
    lore: 'Dệt từ sợi đay núi nhuộm nâu đất bởi bàn tay nghệ nhân miền trung du, mũ trùm rộng che khuất gương mặt trong sương mù. Vải nhẹ mà dai bền, giúp kẻ hành giả giữ nhịp thở đều đặn giữa rừng sâu.',
  },
  giap_da_tho_san_nui_tan: {
    id: 'giap_da_tho_san_nui_tan',
    name: 'Giáp Da Thợ Săn Núi Tản',
    weightClass: 'Giáp Nhẹ – Trung',
    enduranceRequired: 10,
    baseDamageReduction: 0.14,
    baseMudResistance: 0.3,
    corrosionResistance: 0.3,
    price: 1150,
    description:
      'Giáp ngực da thú tán đinh đồng kèm nón rộng vành phường săn Ba Vì, bền bỉ trước đao thương và ngăn chặn phần lớn độc chướng Hắc Thủy.',
    lore: 'Bộ giáp da trâu thuộc thảo mộc đi kèm chiếc nón rộng vành của phường săn cổ quanh dãy Ba Vì. Lớp sáp ong và nhựa rừng phủ kín bề mặt giúp đẩy lùi chướng khí cùng nước độc vùng đầm lầy.',
  },
  giap_sat_tuan_dinh_hau_le: {
    id: 'giap_sat_tuan_dinh_hau_le',
    name: 'Giáp Sắt Tuần Đinh Hậu Lê',
    weightClass: 'Giáp Trung',
    enduranceRequired: 12,
    baseDamageReduction: 0.22,
    baseMudResistance: 0.18,
    postureResistance: 0.18,
    price: 1650,
    description:
      'Áo giáp lân phiến sắt và nón trụ chóp sắt Đại Việt thời Hậu Lê, che chở vững chãi và giữ yên Thế Đỡ trước những loạt công kích dồn dập.',
    lore: 'Chế tác theo quy thức giáp lân phiến của quân tuần đinh kinh thành Đông Kinh xưa, từng lá sắt mỏng buộc chồng lên nhau bằng dây gai dầu. Nón chóp sắt nhẹ đầu mà cứng cáp, thích hợp cho cả cận chiến lẫn hành quân đường dài.',
  },
  trong_giap_ho_ve_den_tan: {
    id: 'trong_giap_ho_ve_den_tan',
    name: 'Trọng Giáp Hộ Vệ Đền Tản',
    weightClass: 'Trọng Giáp Cực Nặng',
    enduranceRequired: 15,
    baseDamageReduction: 0.34,
    baseMudResistance: 0.25,
    postureResistance: 0.35,
    moveSpeedMult: 0.88,
    price: 2350,
    description:
      'Bản giáp đồng sắt chạm hoa văn hộ vệ đền cổ kèm mũ trụ có sừng; hộ thân kiên cố như tường đồng vách sắt và chống choáng vượt trội, song thân giáp trầm nặng khiến bước chạy chậm rãi hơn đôi phần.',
    lore: 'Bộ trọng giáp uy nghi từng đặt hai bên bậc đá điện chính Đền Tản Viên, chạm nổi họa tiết mây cuốn và cặp sừng Sơn Thần trên mũ trụ. Khoác lên thân tựa vác cả tảng đá núi, vững như bàn thạch trước cuồng phong bạo kích.',
  },
  giap_sat_tran_nam: {
    id: 'giap_sat_tran_nam',
    name: 'Giáp Sắt Trấn Nam',
    weightClass: 'Trọng Giáp',
    enduranceRequired: 14,
    baseDamageReduction: 0.18,
    baseMudResistance: 0.2,
    postureResistance: 0.15,
    description: 'Trọng giáp đúc từ thiết trụ biên ải, vững chãi trước đao thương và bùn lạnh Vong Xuyên.',
    lore: 'Bộ trọng giáp của tiền quân Trấn Nam từng đứng chắn nơi cửa ải phương Nam giữa mưa tên lửa đạn. Từng phiến sắt đen lạnh lẽo đè nặng lên vai kẻ mặc, đòi hỏi thể phách bền bỉ mới giữ được bước chân thanh thoát.',
  },
  giap_vay_giao_long: {
    id: 'giap_vay_giao_long',
    name: 'Giáp Vảy Giao Long',
    weightClass: 'Giáp Nhẹ Kháng Độc',
    enduranceRequired: 10,
    baseDamageReduction: 0.1,
    baseMudResistance: 0.45,
    corrosionResistance: 0.65,
    price: 1650,
    description:
      'Giáp nhẹ ghép từ vảy giao long sông Hồng, đẩy lùi mạnh mẽ tà tính ăn mòn của Hắc Thủy và giúp bước chân nhẹ nhõm trên vùng đầm sâu.',
    lore: 'Từng phiến vảy xanh biếc ánh ngọc được Lão Lái Đò Mù vớt lên từ xác giao long dạt vào bãi bồi sau trận đại hồng thủy. Khoác lên người nhẹ tựa áo tơi sương, ngăn chặn phần lớn độc tính ăn mòn của dòng Hắc Thủy.',
  },
  y_phuc_manh_ba: {
    id: 'y_phuc_manh_ba',
    name: 'Áo Choàng Sương Lục Mạnh Bà',
    weightClass: 'Giáp Nhẹ U Minh',
    enduranceRequired: 10,
    baseDamageReduction: 0.14,
    baseMudResistance: 0.35,
    staminaRegenBonus: 0.16,
    dodgeDurationMult: 1.15,
    price: 1400,
    requiredBoss: 'manh_ba',
    bossOriginLabel: 'Chiến Công · Mạnh Bà (Biến Dị)',
    description:
      'Áo choàng lụa xanh lục vương mùi khói canh Vong Tình, nhẹ bẫng theo làn sương âm giúp bước né uyển chuyển và giữ hơi thở bền bỉ giữa bùn lầy.',
    lore: 'Lão Tượng Thần phỏng theo tà áo rách phấp phới bên vạc canh cổ nơi bờ Vong Xuyên mà dệt nên. Sợi tơ nhuộm tro hương lạnh khiến kẻ mặc thoắt ẩn thoắt hiện như bóng khói trên mặt nước âm u.',
  },
  huyet_ma_chien_giap: {
    id: 'huyet_ma_chien_giap',
    name: 'Huyết Ma Liệt Diễm Chiến Giáp',
    weightClass: 'Giáp Trung Hỏa Ngục',
    enduranceRequired: 12,
    baseDamageReduction: 0.24,
    baseMudResistance: 0.22,
    postureResistance: 0.22,
    staminaRegenBonus: 0.08,
    price: 1850,
    requiredBoss: 'huyet_ma',
    bossOriginLabel: 'Chiến Công · Huyết Mã Địa Ngục',
    description:
      'Chiến giáp thiết đen rạn nứt ánh hồng hỏa, mang uy thế xung trận giúp thân thủ vững vàng trước những đòn đánh nặng nề mà chẳng mất đi sức bền.',
    lore: 'Rèn từ mảnh sắt nung đỏ gợi nhớ dáng vẻ chiến mã bốc cháy nơi đáy Sông Lửa Âm Ti. Đường vân đỏ sẫm chạy dọc sống ngực như mạch nham thạch còn âm ỉ hơi nóng địa phủ.',
  },
  ho_phap_nam_thien_giap: {
    id: 'ho_phap_nam_thien_giap',
    name: 'Trọng Giáp Song Hộ Pháp Nam Thiên',
    weightClass: 'Trọng Giáp Trấn Môn',
    enduranceRequired: 15,
    baseDamageReduction: 0.36,
    baseMudResistance: 0.28,
    postureResistance: 0.38,
    moveSpeedMult: 0.9,
    price: 2600,
    requiredBoss: 'nguu_ma',
    bossOriginLabel: 'Chiến Công · Song Hộ Pháp Ngưu – Mã',
    description:
      'Bộ trọng giáp hắc kim khắc ấn trấn môn cùng mũ trụ sừng đồng uy nghiêm, che chắn kiên cố và giữ thế đứng bất động như thạch trụ trước lôi đình.',
    lore: 'Mô phỏng giáp trụ của hai vị thần tướng từng canh giữ bậc ngọc Nam Thiên Môn trước ngày sa đọa. Mỗi phiến giáp đều dày nặng trầm mặc, chứa đựng dư uy của tiếng sấm cổ nơi điện phán xét.',
  },
  chien_giap_do_doc_hac_thuy: {
    id: 'chien_giap_do_doc_hac_thuy',
    name: 'Chiến Bào Đô Đốc Trần Hắc Thủy',
    weightClass: 'Giáp Trung Thủy Quân',
    enduranceRequired: 12,
    baseDamageReduction: 0.23,
    baseMudResistance: 0.42,
    corrosionResistance: 0.45,
    staminaRegenBonus: 0.12,
    dodgeDurationMult: 1.12,
    price: 2100,
    requiredBoss: 'tran_hac_thuy',
    bossOriginLabel: 'Chiến Công · Đô Đốc Trần Hắc Thủy',
    description:
      'Giáp lân phiến thủy quân cổ phủ lớp sơn dầu kháng nước đục kèm áo choàng chàm sẫm, cân bằng giữa phòng ngự vững chãi và bước kiếm linh hoạt trên mặt đầm.',
    lore: 'Chiến bào của vị đô đốc thủy binh xưa từng giữ trọn danh dự kiếm sĩ giữa cơn đại hồng thủy. Dù thân áo vương dấu rêu xanh và muối mặn, từng đường chỉ bạc vẫn toát lên khí phách bất khuất của bậc tướng soái.',
  },
  long_vuong_thuy_cung_giap: {
    id: 'long_vuong_thuy_cung_giap',
    name: 'Long Lân Trọng Giáp Thủy Cung',
    weightClass: 'Trọng Giáp Long Vương',
    enduranceRequired: 14,
    baseDamageReduction: 0.34,
    baseMudResistance: 0.55,
    corrosionResistance: 0.8,
    postureResistance: 0.34,
    price: 3200,
    requiredBoss: 'thuy_tinh',
    bossOriginLabel: 'Chiến Công · Thủy Tinh – Long Vương Sa Đọa',
    description:
      'Trọng giáp ghép từ long lân xanh thẫm và san hô hắc thạch, gần như đẩy lùi trọn vẹn độc tính ăn mòn của Hắc Thủy đồng thời chống chịu mạnh mẽ trước bạo kích.',
    lore: 'Lão Tượng Thần lấy khí tức long vương còn vương trên thân kiếm khách làm khuôn mà đúc nên bộ giáp vảy rồng uy nghi. Ánh lam lạnh lẽo trên vai giáp tựa sóng ngầm đáy bể Bạch Đằng cuộn trào chẳng dứt.',
  },
  thach_cam_nhac_su_bao: {
    id: 'thach_cam_nhac_su_bao',
    name: 'Cẩm Bào Thạch Cầm Nhạc Sư',
    weightClass: 'Giáp Nhẹ Thanh Âm',
    enduranceRequired: 10,
    baseDamageReduction: 0.17,
    baseMudResistance: 0.3,
    staminaRegenBonus: 0.22,
    dodgeDurationMult: 1.24,
    price: 2400,
    requiredBoss: 'mac_thanh_am',
    bossOriginLabel: 'Chiến Công · Thạch Cầm Sư Mạc Thanh Âm',
    description:
      'Cẩm bào ngọc bích viền chỉ vàng đính phiến đá thanh âm nơi cầu vai, nhẹ tựa gió rừng giúp hơi thở hồi phục dồi dào và thân pháp lướt né thanh thoát tuyệt đỉnh.',
    lore: 'Y phục lễ nhạc thời cổ được khâu lại theo dáng áo của nhạc sư Mạc Thanh Âm sau ngày giải thoát chấp niệm. Mỗi khi người mặc chuyển bước tránh đòn, phiến ngọc bên hông khẽ ngân một tiếng thanh trong như giọt nước rơi trong hang đá.',
  },
  giap_xich_viem_tuong_quan: {
    id: 'giap_xich_viem_tuong_quan',
    name: 'Giáp Xích Viêm Tướng Quân',
    weightClass: 'Chiến Giáp Hỏa Đồng',
    enduranceRequired: 13,
    baseDamageReduction: 0.3,
    baseMudResistance: 0.42,
    postureResistance: 0.28,
    price: 2450,
    requiredBoss: 'chu_xich_viem',
    bossOriginLabel: 'Chiến Công · Hỏa Quỷ Tướng Quân Chu Xích Viêm',
    description:
      'Chiến giáp đồng đen nứt rạn ánh than hồng của tiên phong Đại Việt nơi rừng cháy. Lớp đồng tôi lửa chống chịu vững chãi trước đao kiếm và làm dịu hơi nóng thiêu đốt.',
    lore: 'Khi ngọn lửa rừng thiêng ập xuống trại quân xưa, vị tướng tiên phong vẫn đứng chắn trước cổng miếu cho tới lúc giáp đồng nung đỏ chảy quyện vào cốt tủy. Lão Tượng Thần rèn lại dáng giáp ấy để giữ trọn khí phách bất khuất giữa biển tro.',
  },
  giap_than_moc_co_thu: {
    id: 'giap_than_moc_co_thu',
    name: 'Giáp Thần Mộc Cổ Thụ',
    weightClass: 'Trọng Giáp Cổ Mộc',
    enduranceRequired: 15,
    baseDamageReduction: 0.36,
    baseMudResistance: 0.56,
    postureResistance: 0.38,
    price: 3400,
    requiredBoss: 'moc_vuong',
    bossOriginLabel: 'Chiến Công · Cổ Thụ Thành Tinh Mộc Vương Thần Mộc',
    description:
      'Trọng giáp ghép từ vỏ gỗ thiết mộc hóa đá thấm nhựa đỏ thẫm của đại thụ ngàn năm. Thân giáp dày tựa tường thành giúp trụ vững giữa trùng vây và bền bỉ trước lôi điện.',
    lore: 'Được đẽo gọt từ mảnh vỏ cổ thụ từng che rợp sườn núi Tản Viên trước cơn đại hỏa. Tuy dấu than cháy vẫn hằn sâu nơi bờ vai, mạch linh mộc bên trong vẫn âm ỉ truyền sức nặng trầm ổn của đại ngàn.',
  },
  giap_cam_ve_thiet_hoa: {
    id: 'giap_cam_ve_thiet_hoa',
    name: 'Giáp Cấm Vệ Thiết Hỏa',
    weightClass: 'Trọng Giáp Cấm Vệ',
    enduranceRequired: 14,
    baseDamageReduction: 0.34,
    baseMudResistance: 0.48,
    postureResistance: 0.36,
    price: 2750,
    requiredBoss: 'ly_thiet_y',
    bossOriginLabel: 'Chiến Công · Hắc Giáp Cấm Vệ Lý Thiết Y',
    description:
      'Bộ thiết giáp cấm vệ nung đỏ từ hầm mộ cổ tướng quân. Từng phiến sắt dày nặng ngăn cản đao thương, giữ vững thế đứng bất khuất và xua dịu sức nóng thiêu đốt của biển lửa.',
    lore: 'Lão Tượng Thần dựa theo chiến giáp của vị thủ lĩnh cấm vệ Lý Thiết Y từng giữ yên hầm tro ngàn năm mà rèn lại. Dọc theo sống ngực vẫn còn vương sắc đỏ trầm của than đá ong nung qua nhiều thế kỷ.',
  },
};

export const ARMOR_ORDER: ArmorId[] = [
  'chien_bao_lam_son',
  'giap_vai_day_hanh_gia',
  'giap_da_tho_san_nui_tan',
  'giap_sat_tuan_dinh_hau_le',
  'trong_giap_ho_ve_den_tan',
  'giap_sat_tran_nam',
  'giap_vay_giao_long',
  'y_phuc_manh_ba',
  'huyet_ma_chien_giap',
  'ho_phap_nam_thien_giap',
  'chien_giap_do_doc_hac_thuy',
  'long_vuong_thuy_cung_giap',
  'thach_cam_nhac_su_bao',
  'giap_xich_viem_tuong_quan',
  'giap_than_moc_co_thu',
  'giap_cam_ve_thiet_hoa',
];

export const SHOP_ARMOR_ORDER: ArmorId[] = [
  'giap_vai_day_hanh_gia',
  'giap_da_tho_san_nui_tan',
  'giap_sat_tuan_dinh_hau_le',
  'trong_giap_ho_ve_den_tan',
];

export const BOSS_ARMOR_ORDER: ArmorId[] = [
  'y_phuc_manh_ba',
  'huyet_ma_chien_giap',
  'ho_phap_nam_thien_giap',
  'chien_giap_do_doc_hac_thuy',
  'long_vuong_thuy_cung_giap',
  'thach_cam_nhac_su_bao',
  'giap_xich_viem_tuong_quan',
  'giap_cam_ve_thiet_hoa',
  'giap_than_moc_co_thu',
];

export const RING_DEFINITIONS: Record<RingId, RingDefinition> = {
  nhan_ho_tam_dong_co: {
    id: 'nhan_ho_tam_dong_co',
    name: 'Nhẫn Hộ Tâm Đồng Cổ',
    categoryLabel: 'Nhẫn Hộ Mệnh',
    sourceLabel: 'Quà tặng của Lão Tượng Thần nơi Đền Tản Viên',
    shortEffect: 'Dưỡng mạch an tâm, gia tăng đôi phần sinh khí tối đa',
    description:
      'Chiếc nhẫn đồng thau đúc cổ khắc phù văn dưỡng mạch. Khi đeo nơi ngón tay sẽ hòa dịu huyết khí, khiến sinh mệnh người cầm đao thêm dồi dào bền bỉ.',
    lore: 'Vật hộ thân Lão Tượng Thần cất trong chiếc tráp đồng cổ truyền đời tại Đền Tản Viên. Mặt nhẫn ấm nóng theo nhịp tim kẻ đeo, giúp khí huyết bền bỉ hơn trước sát khí yêu ma.',
    accent: '#f59e0b',
  },
  nhan_hut_hon_bach_ngoc: {
    id: 'nhan_hut_hon_bach_ngoc',
    name: 'Nhẫn Hút Hồn Bạch Ngọc',
    categoryLabel: 'Nhẫn Linh Ngọc',
    sourceLabel: 'Thỉnh tại Lò Rèn Lão Tượng Thần',
    price: 1100,
    shortEffect: 'Tụ nạp tàn hồn phiêu tán, thu về nhiều Hồn Phách hơn sau mỗi trận diệt yêu',
    description:
      'Chiếc nhẫn khảm bạch ngọc trong suốt như sương sớm trên đỉnh Tản Viên. Linh khí bên trong tự khắc dẫn dụ tàn hồn kẻ bại trận tụ về, khiến Hồn Phách thu được thêm phần sung mãn.',
    lore: 'Khối bạch ngọc khai thác từ mạch suối linh khí trên đỉnh Tản Viên, có khả năng tụ hợp tàn hồn phiêu tán không để thất thoát vào gió núi.',
    accent: '#e2e8f0',
  },
  bua_tam_nhan_phan_don: {
    id: 'bua_tam_nhan_phan_don',
    name: 'Bùa Tâm Nhãn Phản Đòn',
    categoryLabel: 'Bùa Hộ Mệnh',
    sourceLabel: 'Thỉnh tại Lò Rèn Lão Tượng Thần',
    price: 1350,
    shortEffect: 'Khai mở tâm nhãn giúp dễ nắm bắt khoảnh khắc Đỡ Hoàn Hảo và bồi hồi Thể Lực',
    description:
      'Đạo bùa gỗ trầm khắc hình con mắt giữa mây sét. Người mang bùa nhìn thấu đường đao trong gang tấc, nới rộng thời khắc Đỡ Hoàn Hảo và lập tức khơi thông Thể Lực mỗi độ gạt đòn thành công.',
    lore: 'Tấm bùa gỗ trầm do các cao tăng và võ sư cổ truyền khắc chú tĩnh tâm. Đeo bên người giúp đôi mắt nhìn thấu đường đao trong chớp mắt, biến thế thủ thành nguồn sinh lực dồi dào.',
    accent: '#38bdf8',
  },
  nhan_cuong_luc_son_than: {
    id: 'nhan_cuong_luc_son_than',
    name: 'Nhẫn Cường Lực Sơn Thần',
    categoryLabel: 'Nhẫn Chiến Ý',
    sourceLabel: 'Thỉnh tại Lò Rèn Lão Tượng Thần',
    price: 1500,
    shortEffect: 'Truyền dư uy núi thiêng vào lưỡi thép, tăng cường đao lực và sức phá Thế Đỡ',
    description:
      'Chiếc nhẫn huyền thiết khắc ấn Đức Thánh Tản nặng trĩu nơi đầu ngón tay. Sức nặng uy mãnh thấm vào từng nhát chém, khiến đòn thế vật lý thêm sắc bén và dễ bề đánh vỡ Thế Đỡ đối phương.',
    lore: 'Đúc từ mảnh đá sét đánh rơi xuống sườn núi Tản Viên, nặng trĩu nơi đầu ngón tay. Tương truyền mang theo dư lực dời non lấp bể của Đức Thánh Tản.',
    accent: '#ef4444',
  },
  thuy_hanh_phu: {
    id: 'thuy_hanh_phu',
    name: 'Thủy Hành Phù',
    categoryLabel: 'Bùa Hộ Mệnh',
    sourceLabel: 'Rương Đỉnh Tháp Chuông (Cánh Đồng Trầm Thủy)',
    shortEffect: 'Rẽ sóng nhẹ bước, giảm bớt nặng nề khi lội giữa dòng Hắc Thủy',
    description:
      'Lá bùa ngọc khắc vân sóng cổ của thủy quân Đại Việt. Mang bên thân giúp bước chân bớt trì trệ nặng nề mỗi khi phải băng qua dòng Hắc Thủy sâu thẳm.',
    lore: 'Bùa hộ thân của thủy quân Đại Việt khi hành quân qua bãi lầy và cửa sông nước xiết. Dù nước lũ nhuốm Hắc Khí nặng như chì, bước chân kẻ mang phù vẫn rẽ sóng nhẹ nhàng.',
    accent: '#2dd4bf',
  },
  an_do_doc_tram_thuy: {
    id: 'an_do_doc_tram_thuy',
    name: 'Ấn Đô Đốc Trầm Thủy',
    categoryLabel: 'Tín Vật Hộ Mệnh',
    sourceLabel: 'Chiến lợi phẩm từ Đô Đốc Sa Ngã – Trần Hắc Thủy',
    shortEffect: 'Ngăn trừ độc khí Hắc Thủy và dồn thêm uy lực vào những cú Trọng Kích',
    description:
      'Con dấu đồng phủ hà biển của vị Đô Đốc sa ngã nơi đập tràn cổ. Mang theo bên mình vừa giúp hộ thể trước độc chướng Hắc Thủy, vừa truyền sát khí trầm trọng vào mỗi đòn Trọng Kích giáng xuống.',
    lore: 'Ấn tín chỉ huy hạm đội xưa bị nhấn chìm cùng chủ nhân nơi đập tràn cổ. Sát khí nặng nề còn lưu lại trong từng nét khắc khiến mỗi đòn Trọng Kích giáng xuống đều mang sức nặng ngàn cân.',
    accent: '#14b8a6',
  },
  ngoc_boi_long_vuong: {
    id: 'ngoc_boi_long_vuong',
    name: 'Ngọc Bội Long Vương',
    categoryLabel: 'Ngọc Bội Cổ',
    sourceLabel: 'Hang Ngầm Hạ Lưu (Hồi II – Khu Vực 3)',
    shortEffect: 'Hóa giải thủy lôi tà khí và khơi nguồn dòng Linh Lực lưu chuyển',
    description:
      'Miếng ngọc bội cổ chạm hình Giao Long cuộn sóng. Ánh lam thuần khiết nơi lõi ngọc làm dịu uy thế của thủy khí cùng thiên lôi, đồng thời khiến Linh Lực hồi tụ mau lẹ hơn.',
    lore: 'Bảo vật thủy cung bị sóng lớn đánh dạt vào hang ngầm hạ lưu sông Bạch Đằng. Ánh sáng xanh biếc tỏa ra từ lõi ngọc tự động điều hòa linh mạch và hóa giải lôi điện.',
    accent: '#60a5fa',
  },
  ngoc_boi_thanh_am: {
    id: 'ngoc_boi_thanh_am',
    name: 'Ngọc Bội Thanh Âm',
    categoryLabel: 'Ngọc Bội Cổ Nhạc',
    sourceLabel: 'Chiến lợi phẩm từ Thạch Cầm Sư – Mạc Thanh Âm',
    shortEffect: 'Điều hòa nhịp thở giúp Nội Lực mau chóng lắng dịu và tiếp thêm uy lực cho mọi đạo phù dân gian',
    description:
      'Miếng ngọc bội cổ khắc vân sóng âm của Nhạc Sư Mạc Thanh Âm. Mang bên thân khiến hơi thở điều hòa theo nhịp ngũ cung, Nội Lực hồi phục mau lẹ và bùa chú dân gian thêm phần linh ứng.',
    lore: 'Tín vật bằng ngọc xanh chế tác từ lõi đá vang cổ xưa dưới đáy đầm Trầm Thủy. Dù chỉ khẽ chạm vào vạt áo, miếng ngọc vẫn ngân lên thanh âm trong trẻo giúp người mang giữ vững định lực giữa trùng vây.',
    accent: '#2dd4bf',
  },
  nhan_hoa_am_ngoc_bich: {
    id: 'nhan_hoa_am_ngoc_bich',
    name: 'Nhẫn Hòa Âm Ngọc Bích',
    categoryLabel: 'Nhẫn Cổ Nhạc',
    sourceLabel: 'Lĩnh ngộ nơi Nhạc Sư Mạc Thanh Âm tại Đền Tản Viên',
    price: 1800,
    shortEffect: 'Gạt đòn đúng nhịp liền hồi tụ Linh Lực và truyền dư chấn làm lung lay sâu sắc thế thủ kẻ địch',
    description:
      'Chiếc nhẫn chạm từ mảnh đá thanh âm tinh thuần nhất của bộ đàn cổ. Mỗi khi gạt đòn chuẩn xác theo nhịp kiếm, vòng ngọc ngân vang thu nạp Linh Lực và dội ngược dư chấn nặng nề vào Nội Lực đối phương.',
    lore: 'Mạc Thanh Âm từng mài giũa suốt mấy thập kỷ để giữ lại một khúc dư âm thuần khiết trong lòng chiếc nhẫn bích ngọc. Kẻ biết nương theo nhịp đao của địch thủ sẽ nghe thấy tiếng ngân đồng vọng nơi đầu ngón tay.',
    accent: '#5eead4',
  },
  hoa_tinh_ngoc_boi: {
    id: 'hoa_tinh_ngoc_boi',
    name: 'Hỏa Tinh Ngọc Bội',
    categoryLabel: 'Ngọc Bội Hỏa Linh',
    sourceLabel: 'Chiến lợi phẩm từ Hỏa Quỷ Tướng Quân – Chu Xích Viêm',
    shortEffect: 'Hộ thân trước sức nóng thiêu đốt và tiếp thêm dương hỏa cho các đạo bùa lửa',
    description:
      'Miếng hồng ngọc kết tinh giữa trận hỏa hoạn rừng thiêng, tỏa hơi ấm nhu hòa nơi thắt lưng. Người mang ngọc bội khó bị tro nóng thiêu đốt thương tổn, đồng thời các đạo hỏa phù khi thi triển thêm phần hừng hực uy lực.',
    lore: 'Kỷ vật bên hông vị tướng tiên phong Chu Xích Viêm trước khi sa vào ngọn lửa chấp niệm. Hòn ngọc không chảy tan trong biển tro, trái lại còn gom lấy tinh hoa dương hỏa để che chở kẻ bước qua miền rừng cháy.',
    accent: '#fb923c',
  },
  ho_menh_tran_son: {
    id: 'ho_menh_tran_son',
    name: 'Hộ Mệnh Trấn Sơn',
    categoryLabel: 'Bùa Ngọc Hộ Mệnh',
    sourceLabel: 'Tâm nguyện Người Canh Miếu (Miếu Thần Bị Thiêu Rụi)',
    shortEffect: 'Hóa giải uy thế lửa dữ thiêu đốt và tiếp thêm sức nặng ngàn cân cho đòn Trọng Kích',
    description:
      'Tấm bùa ngọc cổ do người giữ miếu Tản Viên trao phó trước lúc lâm chung. Linh khí núi non kết tụ bên trong vừa làm dịu bỏng rát từ hỏa khí rừng thiêng, vừa dồn lực sơn thạch vào mỗi nhát Trọng Kích.',
    lore: 'Được chế tác từ mảnh ngọc trấn sơn từng đặt trên chính điện miếu thờ Tản Viên Sơn Thánh. Dù ngôi miếu đã tan thành tro bụi, hơi ấm bền bỉ của núi thiêng vẫn lưu giữ nguyên vẹn trong thớ ngọc xanh thẫm.',
    accent: '#34d399',
  },
  nhan_chien_hon_tan_vien: {
    id: 'nhan_chien_hon_tan_vien',
    name: 'Nhẫn Chiến Hồn Tản Viên',
    categoryLabel: 'Nhẫn Anh Linh',
    sourceLabel: 'Tiếng Chuông Chiêu Hồn Rừng Cháy (Tế Đàn Cổ Mộc)',
    shortEffect: 'Chiêu tụ thêm Hồn Phách sau mỗi trận giao tranh và khơi hồi Thể Lực mỗi khi hạ gục địch thủ',
    description:
      'Chiếc nhẫn đồng cổ đúc từ mảnh chuông trận của đội cấm quân tử trận giữa rừng thiêng. Khi mang bên mình, anh linh cổ nhân dẫn tụ thêm Hồn Phách từ kẻ bại trận và tức khắc tiếp thêm luồng hơi thở hồi phục Thể Lực ngay lúc hạ gục yêu ma.',
    lore: 'Khi ba hồi chuông đồng cổ ngân vang khắp ba tầng rừng cháy, tàn hồn các chiến sĩ triều đình xưa cùng hiện về bái tạ trước Cổ Mộc Tế Đàn rồi kết tinh thành chiếc nhẫn đồng ánh lam trầm mặc này.',
    accent: '#f59e0b',
  },
};

export const RING_ORDER: RingId[] = [
  'nhan_ho_tam_dong_co',
  'nhan_hut_hon_bach_ngoc',
  'bua_tam_nhan_phan_don',
  'nhan_cuong_luc_son_than',
  'thuy_hanh_phu',
  'an_do_doc_tram_thuy',
  'ngoc_boi_long_vuong',
  'ngoc_boi_thanh_am',
  'nhan_hoa_am_ngoc_bich',
  'hoa_tinh_ngoc_boi',
  'ho_menh_tran_son',
  'nhan_chien_hon_tan_vien',
];

export const SHOP_RING_ORDER: RingId[] = [
  'nhan_hut_hon_bach_ngoc',
  'bua_tam_nhan_phan_don',
  'nhan_cuong_luc_son_than',
];

export const GOURD_UPGRADE_ITEM_DEFINITIONS: Record<
  'manh_bau_ruou' | 'hat_giong_co_thu',
  {
    id: 'manh_bau_ruou' | 'hat_giong_co_thu';
    name: string;
    category: string;
    shortEffect: string;
    description: string;
    lore: string;
    accent: string;
  }
> = {
  manh_bau_ruou: {
    id: 'manh_bau_ruou',
    name: 'Mảnh Bầu Rượu',
    category: 'Kỳ Vật Cường Hóa Hồ Lô',
    shortEffect: 'Hiến tế tại Lư Hương để dung nạp thêm số lần uống của Bình Hồ Lô',
    description:
      'Mảnh vỏ hồ lô cổ chạm vân mây thấm đẫm linh tửu ngàn năm, cất giấu trong những chiếc Rương Sắt Cổ hiếm hoi giữa cõi u minh. Mang tới Lư Hương tế luyện có thể mở rộng dung lượng Bình Hồ Lô vĩnh viễn.',
    lore: 'Tương truyền các đạo sĩ cổ đại từng dùng quả bầu tiên mọc trên đỉnh linh sơn để chứa rượu trường sinh. Khi thiên địa phân ly, bình vỡ tan thành từng mảnh thất lạc khắp các cổ tự và phế tích phương Nam.',
    accent: '#f59e0b',
  },
  hat_giong_co_thu: {
    id: 'hat_giong_co_thu',
    name: 'Hạt Giống Cổ Thụ',
    category: 'Kỳ Vật Cường Hóa Hồ Lô',
    shortEffect: 'Hiến tế tại Lư Hương để tăng đậm dược tính hồi sinh mỗi ngụm Hồ Lô',
    description:
      'Hạt giống cổ thụ tỏa ánh ngọc vàng ấm áp, kết tinh sinh cơ bất diệt suốt bao đời. Dâng vào tro ấm Lư Hương sẽ thổi bùng dược lực bên trong Bình Hồ Lô, khiến mỗi ngụm rượu hàn gắn vết thương sâu nặng hơn bội phần.',
    lore: 'Rơi rụng từ tán cổ thụ ngàn năm từng che bóng cho những bậc tiền nhân khai sơn lập địa. Dẫu bị niêm phong trong rương sắt lạnh giữa đất chết, mầm sống bên trong vẫn âm ỉ đập nhịp cùng linh mạch sơn hà.',
    accent: '#4ade80',
  },
};

export const LINH_CHAU_HOAN_COT_DEFINITION = {
  id: 'linh_chau_hoan_cot' as const,
  name: 'Linh Châu Hoán Cốt',
  category: 'Kỳ Vật Tẩy Tủy Đạo Gia',
  shortEffect: 'Trao cho Nữ Đạo Sĩ Bảo Quyên tại Đền Tản Viên để hành lễ Tẩy Tủy Hoán Cốt, phân định lại toàn bộ căn cốt',
  description:
    'Viên ngọc linh châu trong suốt như sương sớm trên đỉnh Tản Viên, ẩn chứa tinh hoa thanh tẩy gân cốt của bậc chân nhân thượng cổ. Khi đốt hương dâng lên Nữ Đạo Sĩ Bảo Quyên, khí huyết lẫn căn cơ đều có thể hoàn nguyên như thuở sơ khai để tu luyện theo đường mới.',
  lore: 'Tương truyền đạo sĩ Thanh Tâm Môn luyện thành thứ bảo châu này từ giọt nước nguồn bất tận hòa cùng linh khí đất trời. Kẻ lầm đường giữa cõi đao binh chỉ cần nương nhờ ánh châu một phen là rũ sạch cũ kỹ, tái lập căn cơ vững chãi.',
  accent: '#67e8f9',
};

export const MANH_KHAC_PHU_DEFINITION = {
  id: 'manh_khac_phu' as const,
  name: 'Mảnh Khắc Phù · Tráp Bùa Cổ',
  category: 'Kỳ Vật Khai Mở Ô Phép',
  shortEffect: 'Khai mở vĩnh viễn thêm Ô Phép Thuật trong hành trang đạo pháp',
  description:
    'Mảnh gỗ đào cổ khắc chữ triện Đạo Gia cùng ngăn tráp bằng đồng cũ, dùng để lưu giữ thêm phù chú mà chẳng làm rối loạn tâm thần. Hiến vào lò hương hoặc nhờ Nữ Đạo Sĩ Bảo Quyên khai ấn sẽ nới rộng số đạo phù mang theo bên mình.',
  lore: 'Tráp đựng phù lục của các bậc đạo trưởng thời Lê sơ vốn chia nhiều ngăn tinh xảo, mỗi ngăn áp một tấm bùa trấn khí riêng biệt. Sau cơn binh biến, những mảnh tráp quý giá này thất lạc rải rác quanh núi Tản và đầm sâu.',
  accent: '#fde047',
};

export const MANH_BAU_RUOU_CHEST_IDS: readonly string[] = [
  'iron_chest_act1_manh_bau_ruou',
  'iron_chest_act2_manh_bau_ruou',
  'iron_chest_act2_z4_manh_bau_ruou',
  'chest_z4_water_channel_treasure',
  'boss_ly_thiet_y_manh_bau_ruou',
];

export const HAT_GIONG_CO_THU_CHEST_IDS: readonly string[] = [
  'iron_chest_act1_hat_giong_co_thu',
  'iron_chest_act2_hat_giong_co_thu',
];

export const INFUSION_EMBER_ORDER: InfusionEmberId[] = [
  'than_huyet_sat',
  'than_loi_dinh',
  'than_han_suong',
  'than_hoa_nguc',
  'than_tran_ma',
];

export const INFUSION_EMBER_DEFINITIONS: Record<InfusionEmberId, InfusionEmberDefinition> = {
  than_huyet_sat: {
    id: 'than_huyet_sat',
    name: 'Than Huyết Sát',
    unlocksInfusion: 'xuat_huyet',
    sourceLabel: 'Đàn Tế Ẩn Trên Mái Cổ Cầu Nại Hà (Hồi I)',
    color: '#b91c1c',
    accent: '#fca5a5',
    description:
      'Khối than đỏ thẫm nhuốm sát khí trận tiền phương Nam, ẩn giấu nơi đàn tế hoang phế chốn cõi âm. Đưa vào bếp lò giúp lưỡi thép rạch sâu mạch huyết, dồn sát khí bộc phát dữ dội.',
  },
  than_loi_dinh: {
    id: 'than_loi_dinh',
    name: 'Than Lôi Đình',
    unlocksInfusion: 'loi',
    sourceLabel: 'Đàn Rồng Chìm Sau Ngai Thủy Tinh — Thủy Cung Sa Đọa (Hồi II)',
    color: '#0ea5e9',
    accent: '#fde047',
    description:
      'Khối than cổ kết tụ từ thiên lôi giáng xuống đàn rồng trầm thủy nơi đáy sông Bạch Đằng. Trao cho Lão Tượng Thần sẽ khai mở bí thuật dẫn sấm sét vào sống thép.',
  },
  than_han_suong: {
    id: 'than_han_suong',
    name: 'Than U Minh',
    unlocksInfusion: 'han',
    sourceLabel: 'Bí Tích Chưa Khai Mở (Hồi III)',
    color: '#38bdf8',
    accent: '#bae6fd',
    description:
      'Khối than lạnh thấu xương kết tụ từ hàn khí cõi U Minh sâu thẳm. Trao cho Lão Tượng Thần giúp tôi luyện lưỡi binh khí mang sương giá làm trì trệ thân pháp.',
  },
  than_hoa_nguc: {
    id: 'than_hoa_nguc',
    name: 'Than Dương Hỏa',
    unlocksInfusion: 'hoa',
    sourceLabel: 'Bí Tích Chưa Khai Mở (Hồi IV)',
    color: '#ea580c',
    accent: '#fb923c',
    description:
      'Ngọn than rực cháy dương hỏa tinh thuần còn lưu dấu từ núi thiêng phương Bắc. Giao vào lò rèn Lão Tượng Thần để khai mở cổ pháp dẫn lửa dương cương lên binh khí.',
  },
  than_tran_ma: {
    id: 'than_tran_ma',
    name: 'Than Hồng Ngàn Năm',
    unlocksInfusion: 'tran_ma',
    sourceLabel: 'Bí Tích Chưa Khai Mở (Hồi V)',
    color: '#ca8a04',
    accent: '#fef08a',
    description:
      'Ngọn than linh thiêng cháy suốt nghìn năm chẳng tắt nơi thánh địa cổ xưa. Trao vào lò rèn để khắc ấn Kim Quang thanh tẩy tà khí nơi bóng tối.',
  },
};

export const WEAPON_INFUSION_ORDER: Array<Exclude<WeaponInfusionId, 'none'>> = [
  'huyen_minh',
  'hoa',
  'loi',
  'han',
  'xuat_huyet',
  'tran_ma',
];

export const WEAPON_INFUSION_DEFINITIONS: Record<
  Exclude<WeaponInfusionId, 'none'>,
  WeaponInfusionDefinition
> = {
  huyen_minh: {
    id: 'huyen_minh',
    name: 'Khảm Huyền Minh',
    titleLabel: 'Huyền Minh',
    soulCost: 360,
    color: '#0284c7',
    accent: '#7dd3fc',
    shortEffect: 'Chuyển hóa binh khí cộng hưởng sâu theo Linh Căn, mang hàn quang xuyên giáp',
    description:
      'Khắc phù ấn Huyền Minh của Đền Tản Viên vào sống thép, dẫn linh khí thiên thanh thay cho sức vóc thuần túy để bậc pháp sư cầm đao vẫn phát huy trọn vẹn uy lực.',
    strongAgainstLabel: 'Linh quang xuyên thấu giáp kim cùng âm linh, thích hợp với đạo sĩ trọng Linh Căn.',
  },
  hoa: {
    id: 'hoa',
    name: 'Khảm Hỏa Viêm',
    titleLabel: 'Hỏa Viêm',
    requiredEmber: 'than_hoa_nguc',
    soulCost: 350,
    color: '#ea580c',
    accent: '#fdba74',
    shortEffect: 'Ngọn lửa dương cương thiêu đốt cỏ cây cùng huyết nhục',
    description:
      'Nung chảy binh khí cùng dương hỏa tinh thuần, để mỗi nhát chém vương ngọn lửa âm ỉ chẳng tắt.',
    strongAgainstLabel: 'Lửa dương bén cỏ khô rễ mục, đốt rụi thân xác trần gian.',
  },
  loi: {
    id: 'loi',
    name: 'Khảm Lôi Điện',
    titleLabel: 'Lôi Điện',
    requiredEmber: 'than_loi_dinh',
    soulCost: 450,
    color: '#0ea5e9',
    accent: '#fef08a',
    shortEffect: 'Thiên lôi dẫn thủy phá giáp, gieo Chấn Lôi làm rạn vỡ thế thủ địch',
    description:
      'Dẫn thiên lôi vào sống thép, tạo ra xung điện lan tỏa dữ dội khiến kẻ địch trúng đòn dễ bị phá vỡ Nội Lực.',
    strongAgainstLabel: 'Sấm sét gặp nước càng thêm mãnh liệt, gieo Chấn Lôi xuyên thấu vảy giáp dày nặng.',
  },
  han: {
    id: 'han',
    name: 'Khảm Hàn Băng',
    titleLabel: 'Hàn Băng',
    requiredEmber: 'than_han_suong',
    soulCost: 400,
    color: '#38bdf8',
    accent: '#e0f2fe',
    shortEffect: 'Hàn khí làm trì trệ thân pháp, tích tụ băng sương bộc phát tê buốt',
    description:
      'Tôi thép trong sương lạnh cõi U Minh, mỗi đường đao phủ lớp băng mỏng khiến thân pháp hóa nặng nề rồi nổ vỡ hàn khí.',
    strongAgainstLabel: 'Hàn sương ghìm bước chân cuồng loạn, khắc chế khí nóng thiêu đốt.',
  },
  xuat_huyet: {
    id: 'xuat_huyet',
    name: 'Khảm Xuất Huyết',
    titleLabel: 'Xuất Huyết',
    requiredEmber: 'than_huyet_sat',
    soulCost: 420,
    color: '#dc2626',
    accent: '#fecaca',
    shortEffect: 'Rạch sâu mạch huyết, dồn sát khí bộc phát Bạo Huyết',
    description:
      'Khắc rãnh huyết lên lưỡi binh khí; những đường đao liên tiếp sẽ khiến thương tích vỡ òa dữ dội.',
    strongAgainstLabel: 'Huyết khí rỉ tràn, tàn phá mọi sinh linh mang thân xác máu thịt.',
  },
  tran_ma: {
    id: 'tran_ma',
    name: 'Khảm Trấn Ma',
    titleLabel: 'Trấn Ma',
    requiredEmber: 'than_tran_ma',
    soulCost: 380,
    color: '#d97706',
    accent: '#fef08a',
    shortEffect: 'Kim quang thanh tẩy uế khí, đẩy lùi tà linh chốn âm u',
    description:
      'Mạ phù văn Kim Quang lên lưỡi thép để thanh tẩy âm khí và chấn vỡ thế phòng ngự tà đạo.',
    strongAgainstLabel: 'Ánh dương quang rạch tan sương tối, xua đuổi bóng ma cõi âm.',
  },
};


export const HERB_DEFINITIONS: Record<HerbId, HerbDefinition> = {
  bi_ngan: {
    id: 'bi_ngan',
    name: 'Cánh Hoa Bỉ Ngạn',
    shortEffect: 'Nhuộm sắc huyết vào lưỡi đao, tăng sát khí mỗi nhát chém',
    description:
      'Đóa hoa đỏ thẫm chỉ nở nơi ranh giới sinh tử, hút cạn chấp niệm còn sót lại của người qua sông Quên. Ngâm vào rượu linh sẽ thổi bùng cơn khát máu âm ỉ trong Huyết Linh Đao.',
    color: '#c92a2a',
    accent: '#ff6b6b',
    duration: GOURD_BUFF_DURATION_SEC,
    requiredRecipe: 'bi_kip_ngam_ruou_am_ty',
  },
  bun_lanh: {
    id: 'bun_lanh',
    name: 'Bùn Lạnh Vong Xuyên',
    shortEffect: 'Lắng dịu tâm thần, giữ vững thế thủ khi đón đòn nặng',
    description:
      'Thứ bùn đen lạnh buốt lắng sâu dưới đáy sông Vong Xuyên và những hầm mộ bị lãng quên. Hơi lạnh thấm vào huyết mạch giúp người cầm đao vững tâm như thạch trụ trước cuồng phong.',
    color: '#3b5266',
    accent: '#7ea6c4',
    duration: GOURD_BUFF_DURATION_SEC,
    requiredRecipe: 'bi_kip_ngam_ruou_am_ty',
  },
  tro_tan: {
    id: 'tro_tan',
    name: 'Tro Tàn Nhân Gian',
    shortEffect: 'Khơi thông hơi thở, giữ thế đao bất động giữa mưa đòn',
    description:
      'Tro hương từ những nén nhang cúng tế phương Nam rơi rụng xuống tận đáy Địa Phủ. Mùi khói trầm thoang thoảng đánh thức sinh khí dương gian, khiến thân thể vững vàng không nao núng.',
    color: '#9c8c74',
    accent: '#e0d3bd',
    duration: GOURD_BUFF_DURATION_SEC,
  },
  mat_dang: {
    id: 'mat_dang',
    name: 'Mật Đắng Mạnh Bà',
    shortEffect: 'Gột rửa mọi tà khí uế trọc và sớm định lại nội tức',
    description:
      'Tinh chất đắng chát kết tụ nơi đáy vạc Canh Vong Tình sau khi oán linh tan rã. Một ngụm đắng ngắt nơi cuống họng đủ sức xua tan màn sương lãng quên và bùn độc bám víu linh hồn.',
    color: '#2b5e4a',
    accent: '#57e3a6',
    duration: GOURD_BUFF_DURATION_SEC,
    requiredRecipe: 'bi_kip_ngam_ruou_am_ty',
  },
  hoa_u_lan: {
    id: 'hoa_u_lan',
    name: 'Hoa U Lan',
    shortEffect: 'Tỏa ánh lam lạnh lẽo, bồi bổ Linh Lực mỗi khi nâng bầu rượu',
    description:
      'Loài lan trắng pha sắc lam mờ ảo mọc lặng lẽ bên những bậc đá ẩm sương nơi Vong Xuyên. Sương đêm đọng trên cánh hoa ngưng tụ linh khí thanh khiết, giúp người uống rượu hồ lô hồi phục thần trí và Linh Lực.',
    color: '#2b6a94',
    accent: '#8cd8ff',
    duration: GOURD_BUFF_DURATION_SEC,
    requiredRecipe: 'bi_kip_ngam_ruou_am_ty',
  },
  thuy_lien_den: {
    id: 'thuy_lien_den',
    name: 'Thủy Liên Đen',
    shortEffect: 'Sen đen viền ngọc bích lọc chướng khí Hắc Thủy, bồi bổ Linh Lực',
    description:
      'Đóa sen đen tuyền nở lặng lẽ nơi rìa vũng Hắc Thủy và những mũi thuyền đắm ở Cánh Đồng Trầm Thủy. Viền cánh phát ánh lam ngọc có khả năng hút sạch độc chướng và cô đọng linh khí thanh hàn.',
    color: '#0f3d3b',
    accent: '#3bf5d0',
    duration: GOURD_BUFF_DURATION_SEC,
  },
  re_da_ngan_nam: {
    id: 're_da_ngan_nam',
    name: 'Rễ Đa Ngàn Năm',
    shortEffect: 'Rễ cổ thụ vỏ vàng uốn lượn, dưỡng gân cốt và tăng hồi Thể Lực',
    description:
      'Chùm rễ cổ thụ kết tụ tinh hoa đất trời suốt ngàn năm dưới gốc đa cổ và phế tích đền Tản Viên. Khi nấu luyện thành đan dược giúp thông suốt kinh mạch, hồi phục gân cốt bền bỉ.',
    color: '#7a4d18',
    accent: '#f0b94a',
    duration: GOURD_BUFF_DURATION_SEC,
  },
  suong_mu_thao: {
    id: 'suong_mu_thao',
    name: 'Sương Mù Thảo',
    shortEffect: 'Dương xỉ ánh bạc hứng sương đỉnh cao, khuếch đại uy lực Phép Thuật',
    description:
      'Loài thảo mộc lá bạc chỉ mọc trên mái đình cổ, đỉnh tháp chuông và những vách đá đón sương mù trên cao. Tinh chất thanh linh bên trong giúp tụ khí cực nhanh và tăng cường bùa chú.',
    color: '#4f6578',
    accent: '#e4f2ff',
    duration: GOURD_BUFF_DURATION_SEC,
  },
  huyet_duong_xi: {
    id: 'huyet_duong_xi',
    name: 'Huyết Dương Xỉ',
    shortEffect: 'Dương xỉ rực sắc than đỏ bên khe đá cháy, kích phát sát khí cuồng bạo',
    description:
      'Nhánh dương xỉ mang sắc đỏ tía như than hồng mọc dọc khe vực đá và bệ thờ cháy xém ở đất Tản Viên. Thúc ép huyết khí bùng nổ mãnh liệt khi giao chiến nhưng khiến hộ thể suy yếu đôi phần.',
    color: '#75171d',
    accent: '#ff5a3c',
    duration: GOURD_BUFF_DURATION_SEC,
  },
};

export const HERB_ORDER: HerbId[] = [
  'bi_ngan',
  'bun_lanh',
  'tro_tan',
  'mat_dang',
  'hoa_u_lan',
  'thuy_lien_den',
  're_da_ngan_nam',
  'suong_mu_thao',
  'huyet_duong_xi',
];

export const CONSUMABLE_DEFINITIONS: Record<ConsumableId, ConsumableDefinition> = {
  dan_hoan_hoi_khi: {
    id: 'dan_hoan_hoi_khi',
    name: 'Đan Hoàn Hồi Khí',
    shortEffect: 'Điều hòa hơi thở tức thì, phục hồi sức lực dồi dào',
    description:
      'Viên đan ngọc luyện từ hàn khí sông Quên, vừa chạm đầu lưỡi đã hóa thành luồng thanh khí xua tan cơn mệt lả giữa trận huyết chiến.',
    herbCost: { herbId: 'bun_lanh', qty: 1 },
    soulCost: 30,
    color: '#2a4a3c',
    accent: '#6ee09c',
  },
  bot_tro_ho_than: {
    id: 'bot_tro_ho_than',
    name: 'Bột Tro Hộ Thân',
    shortEffect: 'Khoác lớp tro thiêng khiến thân thể bất động trước đòn đánh',
    description:
      'Bột tro luyện từ hương trầm cổ tự phương Nam. Xoa lên chiến bào sẽ phủ lớp linh khí trầm mặc, giữ thế kiếm không bị lay chuyển dù gươm đao chém tới.',
    herbCost: { herbId: 'tro_tan', qty: 1 },
    soulCost: 35,
    color: '#594e3f',
    accent: '#e6d3b3',
    requiredRecipe: 'bi_kip_ho_than',
  },
  huyet_dan_cap_toc: {
    id: 'huyet_dan_cap_toc',
    name: 'Huyết Đan Cấp Tốc',
    shortEffect: 'Thấm dần vào kinh mạch, từ từ cầm máu và bồi đắp sinh lực',
    description:
      'Nén tinh huyết chiết từ những cánh Bỉ Ngạn thấm sương đêm. Nuốt vội giữa trận huyết chiến để dược lực từ từ lan tỏa hàn gắn vết thương sâu mà chẳng cần nâng bình rượu.',
    herbCost: { herbId: 'bi_ngan', qty: 1 },
    soulCost: 40,
    color: '#63181e',
    accent: '#ff666e',
    requiredRecipe: 'bi_kip_huyet_dan',
  },
  linh_tuc_dan: {
    id: 'linh_tuc_dan',
    name: 'Linh Tức Đan',
    shortEffect: 'Thanh tẩy tâm trí và khơi dậy dòng Linh Lực thuần khiết',
    description:
      'Viên linh đan trong suốt như giọt sương đêm chiết từ cánh Hoa U Lan. Tan nhẹ nơi đầu lưỡi, đưa dòng khí lạnh thanh tao chảy khắp kinh mạch để nuôi dưỡng bùa chú và hỏa khí.',
    herbCost: { herbId: 'hoa_u_lan', qty: 1 },
    soulCost: 35,
    color: '#1c3c54',
    accent: '#7cd4ff',
    requiredRecipe: 'bi_kip_ho_than',
  },
  dan_giai_doc_hac_thuy: {
    id: 'dan_giai_doc_hac_thuy',
    name: 'Đan Giải Độc Hắc Thủy',
    shortEffect: 'Thanh tẩy chướng độc Hắc Thủy tức thì và dựng màn hộ thể kháng độc bền lâu',
    description:
      'Linh đan thanh bích điều chế từ Thủy Liên Đen và Hoa U Lan. Vừa nuốt vào bụng liền tẩy sạch khí ăn mòn Hắc Thủy bám trên da thịt, đồng thời kết màn linh khí ngăn trừ độc nước trong một hồi lâu.',
    herbCost: { herbId: 'thuy_lien_den', qty: 1 },
    extraHerbCosts: [{ herbId: 'hoa_u_lan', qty: 1 }],
    soulCost: 45,
    color: '#114242',
    accent: '#5eead4',
  },
  linh_dan_cuong_can: {
    id: 'linh_dan_cuong_can',
    name: 'Linh Đan Cường Cân',
    shortEffect: 'Từ từ hàn gắn thương tích và khơi thông hơi thở hồi phục Thể Lực',
    description:
      'Viên đan vàng óng luyện từ Rễ Đa Ngàn Năm kết hợp Hoa U Lan, tỏa dòng sinh khí ấm áp liên tục hàn gắn vết thương sâu nặng và khiến Thể Lực hồi phục mau lẹ hơn.',
    herbCost: { herbId: 're_da_ngan_nam', qty: 1 },
    extraHerbCosts: [{ herbId: 'hoa_u_lan', qty: 1 }],
    soulCost: 45,
    color: '#5c3c14',
    accent: '#f5c762',
  },
  tu_linh_dan: {
    id: 'tu_linh_dan',
    name: 'Tụ Linh Đan',
    shortEffect: 'Bồi bổ Linh Lực dồi dào và khuếch đại uy thế của mọi đạo bùa chú',
    description:
      'Ngọc đan ánh bạc chưng cất từ Sương Mù Thảo và Thủy Liên Đen, lập tức rót luồng thanh khí vào đan điền làm đầy Linh Lực và khiến pháp thuật phát uy mãnh liệt hơn trong thoáng chốc.',
    herbCost: { herbId: 'suong_mu_thao', qty: 1 },
    extraHerbCosts: [{ herbId: 'thuy_lien_den', qty: 1 }],
    soulCost: 50,
    color: '#1c3e59',
    accent: '#b8e8ff',
  },
  huyet_khi_tan: {
    id: 'huyet_khi_tan',
    name: 'Huyết Khí Tán',
    shortEffect: 'Thúc bùng sát khí nâng cao đao lực và Định Lực, song khiến hộ thể mong manh hơn',
    description:
      'Bột thuốc đỏ thẫm nghiền từ Huyết Dương Xỉ và Rễ Đa Ngàn Năm. Đốt cháy huyết khí giúp từng đường đao mạnh mẽ hơn hẳn và giữ vững Định Lực, đổi lại khiến thân thể dễ tổn thương hơn trước gươm giáo.',
    herbCost: { herbId: 'huyet_duong_xi', qty: 1 },
    extraHerbCosts: [{ herbId: 're_da_ngan_nam', qty: 1 }],
    soulCost: 50,
    color: '#5e1419',
    accent: '#ff6952',
  },
  thanh_tam_dan: {
    id: 'thanh_tam_dan',
    name: 'Thanh Tâm Đan',
    shortEffect: 'Thấm dần hồi phục sinh lực, đồng thời tẩy sạch lửa thiêu, độc Hắc Thủy cùng sương mê loạn',
    description:
      'Viên đan ngọc thanh lạnh do nữ đạo sĩ Bảo Quyên tinh luyện bên lò Đan Sa Đền Tản Viên. Dược tính dịu mát thấm chậm vào kinh mạch để bồi đắp sinh khí, lại lập tức xua tan hơi lửa thiêu đốt, khí ăn mòn Hắc Thủy và cơn mê loạn vương trên thân.',
    herbCost: { herbId: 'hoa_u_lan', qty: 1 },
    extraHerbCosts: [{ herbId: 'thuy_lien_den', qty: 1 }],
    soulCost: 45,
    color: '#114d4c',
    accent: '#67e8f9',
  },
  ho_mach_dan: {
    id: 'ho_mach_dan',
    name: 'Hộ Mạch Đan',
    shortEffect: 'Từ từ dưỡng huyết hồi sinh lực, kết màn chân khí kháng lửa độc và giữ vững định lực',
    description:
      'Linh đan chu sa bào chế theo mật phương giấu trong Bình Đan Sa của đạo sĩ Khắc Minh. Nuốt vào bụng liền tỏa luồng ấm áp hàn gắn thương thế từ từ, đồng thời dựng lớp chân khí che chở kinh mạch trước lửa dữ cùng chướng độc.',
    herbCost: { herbId: 're_da_ngan_nam', qty: 1 },
    extraHerbCosts: [{ herbId: 'tro_tan', qty: 1 }],
    soulCost: 50,
    color: '#6b2218',
    accent: '#fbbf24',
  },
};

export const CONSUMABLE_ORDER: ConsumableId[] = [
  'dan_hoan_hoi_khi',
  'bot_tro_ho_than',
  'huyet_dan_cap_toc',
  'linh_tuc_dan',
  'dan_giai_doc_hac_thuy',
  'linh_dan_cuong_can',
  'tu_linh_dan',
  'huyet_khi_tan',
  'thanh_tam_dan',
  'ho_mach_dan',
];

export const BAO_QUYEN_ALCHEMY_ORDER: ConsumableId[] = ['thanh_tam_dan', 'ho_mach_dan'];

export const RECIPE_DEFINITIONS: Record<RecipeId, RecipeDefinition> = {
  bi_kip_ho_than: {
    id: 'bi_kip_ho_than',
    name: 'Bí Kíp Hộ Thân',
    shortEffect: 'Khai mở công thức luyện Bột Tro Hộ Thân và Linh Tức Đan tại Lư Hương',
    description:
      'Cuộn giấy dó ố vàng ghi chép pháp luyện tro hương hộ thân và linh đan tụ khí của đạo sĩ thời cổ. Từng nét bút chu sa vẫn còn vương mùi trầm hương ấm áp giữa cõi u minh.',
    accent: '#e8cfa0',
  },
  bi_kip_huyet_dan: {
    id: 'bi_kip_huyet_dan',
    name: 'Bí Kíp Huyết Đan',
    shortEffect: 'Khai mở công thức luyện Huyết Đan Cấp Tốc tại Lư Hương',
    description:
      'Bản chép tay cũ kỹ vấy sắc đỏ hoa Bỉ Ngạn, truyền lại phương pháp cô đặc tinh huyết để cầm máu giữa vòng vây ác quỷ mà không cần dừng bước nâng bầu.',
    accent: '#ff7b82',
  },
  bi_kip_ngam_ruou_am_ty: {
    id: 'bi_kip_ngam_ruou_am_ty',
    name: 'Bí Kíp Ngâm Rượu Âm Ty',
    shortEffect: 'Khai mở toàn bộ cổ pháp ngâm dược liệu Âm Ti vào Bình Hồ Lô',
    description:
      'Thẻ tre cổ khắc mật chú luyện tửu nơi bờ sông Quên, chỉ dạy cách dung hòa huyết hoa Bỉ Ngạn, bùn lạnh Vong Xuyên, mật đắng và Hoa U Lan vào trong rượu linh.',
    accent: '#8cd8ff',
  },
  bi_kip_giai_doc_hac_thuy: {
    id: 'bi_kip_giai_doc_hac_thuy',
    name: 'Cuộn Công Thức: Đan Giải Độc Hắc Thủy',
    shortEffect: 'Khai mở công thức pha chế Đan Giải Độc Hắc Thủy tại Lư Hương',
    description:
      'Cuộn giấy dầu thấm nước lũ tìm thấy bên thi hài quân sĩ thủ đê. Ghi chép tỉ mỉ cách luyện Hoa U Lan thành linh đan thanh giải độc chướng ăn mòn của Cánh Đồng Trầm Thủy.',
    accent: '#5eead4',
  },
};

export const RECIPE_ORDER: RecipeId[] = [
  'bi_kip_ho_than',
  'bi_kip_huyet_dan',
  'bi_kip_ngam_ruou_am_ty',
  'bi_kip_giai_doc_hac_thuy',
];

export const UPGRADE_MATERIAL_DEFINITIONS: Record<UpgradeMaterialId, UpgradeMaterialDefinition> = {
  than_thiet: {
    id: 'than_thiet',
    name: 'Mảnh Vỡ Thần Thiết',
    tierLabel: 'Tầng Rèn Sơ Khởi',
    description:
      'Mảnh thiên thiết vỡ vụn rơi xuống từ Thiên Đình khi chiến hỏa bùng nổ, vẫn còn tỏa hơi nóng rực. Dùng để tôi luyện binh khí và chiến bào những bậc đầu tiên.',
    accent: '#f0be7a',
  },
  khoi_than_thiet_lon: {
    id: 'khoi_than_thiet_lon',
    name: 'Khối Thần Thiết Lớn',
    tierLabel: 'Tầng Rèn Trung Cấp',
    description:
      'Khối thiên thiết nặng trịch thấm đẫm tinh hỏa âm ty, ẩn giấu trong các tầng tháp cổ và vực sâu. Khi nung đỏ dưới tro Lư Hương sẽ thổi bùng uy lực sắc bén vượt bậc.',
    accent: '#ff9d5c',
  },
  manh_than_thiet_co: {
    id: 'manh_than_thiet_co',
    name: 'Mảnh Thần Thiết Cổ',
    tierLabel: 'Tầng Rèn Thượng Cấp',
    description:
      'Mảnh thần thiết cổ xưa còn in dấu thiên lôi từ thời khai thiên lập địa. Thứ kim thạch hiếm gặp nơi đáy khe nứt sâu thẳm, đủ sức tôi rèn thần binh gần chạm cực cảnh.',
    accent: '#d6a6ff',
  },
  than_thiet_nguyen_khoi: {
    id: 'than_thiet_nguyen_khoi',
    name: 'Thần Thiết Nguyên Khối',
    tierLabel: 'Tầng Rèn Cực Cảnh',
    description:
      'Tấm thần thiết nguyên vẹn hiếm có bậc nhất tam giới, ngưng kết thiên uy bất diệt. Chỉ một lần dung luyện cũng đủ đưa thanh đao và giáp trụ bước tới đỉnh cao tuyệt đối.',
    accent: '#ffe88a',
  },
  than_hong_ngan_nam: {
    id: 'than_hong_ngan_nam',
    name: 'Than Hồng Ngàn Năm',
    tierLabel: 'Kỳ Hỏa Thất Lạc',
    description:
      'Khối than thiêng cháy âm ỉ suốt nghìn năm trong cổ thư truyền lại, tung tích mờ mịt giữa cõi loạn. Là ngọn lửa thần bí bắt buộc để Lão Tượng Thần luyện hóa Tàn Tro Linh Hồn Trùm thành Thần Binh hoặc Bí Thuật.',
    accent: '#ff6b35',
  },
};

export const UPGRADE_MATERIAL_ORDER: UpgradeMaterialId[] = [
  'than_thiet',
  'khoi_than_thiet_lon',
  'manh_than_thiet_co',
  'than_thiet_nguyen_khoi',
  'than_hong_ngan_nam',
];

export const WEAPON_DEFINITIONS: Record<WeaponId, WeaponDefinition> = {
  huyet_linh_dao: {
    id: 'huyet_linh_dao',
    name: 'Huyết Linh Đao',
    weaponClass: 'Huyết Đao Cổ',
    damageMult: 0.84,
    postureMult: 0.9,
    reqStr: 10,
    reqDex: 10,
    scaleStr: 'E',
    scaleDex: 'E',
    maxScaleStr: 'C',
    maxScaleDex: 'C',
    reachBonus: 0,
    speedMult: 1.0,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'dai_viet',
    slashColor: '#ef4444',
    accent: '#ef4444',
    description: 'Thanh cổ đao đỏ thẫm thấm đẫm chấp niệm, cân bằng giữa tốc độ vung đao và lực phá nội lực. Sở hữu bí tính Hấp Linh, mỗi nhát chém trúng yêu tà đều âm thầm hút lấy một tia linh khí bồi hoàn cho chủ nhân.',
    lore: 'Vốn là thanh đoản đao gắn liền với lời thề dưới đáy Vong Xuyên. Sắc đỏ âm ỉ trên thân sắt không phải sơn son mà là dấu tích của bao linh hồn bất khuất từng chém xuyên màn sương Địa Phủ, nay vẫn khát khao hấp thu linh khí từ tà ma.',
  },
  muoi_dong_vong_tinh: {
    id: 'muoi_dong_vong_tinh',
    name: 'Muôi Đồng Vong Tình',
    weaponClass: 'Trọng Chùy Cổ Đồng',
    damageMult: 1.18,
    postureMult: 1.52,
    reqStr: 16,
    reqDex: 10,
    reqInt: 14,
    scaleStr: 'A',
    scaleDex: 'D',
    scaleInt: 'C',
    reachBonus: 6,
    speedMult: 0.9,
    gripStyle: 'two_hand_heavy',
    archetype: 'blunt_flurry',
    archetypeLabel: 'Côn & Song Chùy',
    origin: 'boss',
    slowOnHitSec: 2.5,
    slashColor: '#10b981',
    accent: '#10b981',
    description: 'Trọng binh đúc từ Tàn Tro Mạnh Bà: phá mạnh Nội Lực và gieo chướng khí Vong Tình khiến bước chân cùng nhịp vung đao của địch hóa nên trì trệ nặng nề.',
    lore: 'Lão Tượng Thần dùng lửa thiêng Tản Viên nung chảy chiếc muôi đồng bên vạc canh Vong Tình rồi trui cùng oán niệm bờ sông Quên. Mỗi nhịp vung tỏa ánh lục bích làm rã rời gân cốt và khí thế đối phương.',
  },
  huyet_nha_dao: {
    id: 'huyet_nha_dao',
    name: 'Huyết Nha Đao',
    weaponClass: 'Huyết Nhận Loan Đao',
    damageMult: 1.12,
    postureMult: 1.05,
    reqStr: 12,
    reqDex: 15,
    reqInt: 13,
    scaleStr: 'C',
    scaleDex: 'A',
    scaleInt: 'C',
    reachBonus: 4,
    speedMult: 1.08,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'boss',
    lifestealPerHit: 6,
    slashColor: '#dc2626',
    accent: '#dc2626',
    description: 'Loan đao răng cưa luyện từ Tàn Tro Huyết Mã: lưỡi cong bén ngọt hút ngược tinh huyết đối thủ về bồi đắp sinh cơ cho người cầm đao mỗi nhát chém trúng đích.',
    lore: 'Lưỡi đao cong uốn tựa răng nanh của chiến mã địa ngục, dọc sống thép luôn rỉ ra làn sương đỏ rực. Người cầm đao càng chém sâu vào trận địch, huyết khí càng trào ngược về nuôi dưỡng sinh mệnh bản thân.',
  },
  song_phu_loi_nguc: {
    id: 'song_phu_loi_nguc',
    name: 'Song Phủ Lôi Ngục',
    weaponClass: 'Trọng Phủ Thiên Lôi',
    damageMult: 1.28,
    postureMult: 1.38,
    reqStr: 18,
    reqDex: 12,
    reqInt: 15,
    scaleStr: 'A',
    scaleDex: 'C',
    scaleInt: 'B',
    reachBonus: 8,
    speedMult: 0.88,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'boss',
    lightningBonus: 14,
    heavyLightningBurst: true,
    slashColor: '#a855f7',
    accent: '#a855f7',
    description: 'Đại phủ song nhận rèn từ Tàn Tro Song Hộ Pháp: Đánh Mạnh [U] giáng luồng Thiên Lôi Chấn Động gây sát thương lôi phụ và choáng nặng.',
    lore: 'Búa sắt Ngưu Đầu và trường thương Mã Diện được Lão Tượng Thần hợp nhất dưới búa thần Tản Viên. Hai lưỡi phủ nặng nề rít lên tiếng sấm u minh, mỗi cú bổ mạnh đều triệu gọi cột điện tử kim chấn động sơn lâm.',
  },

  // =====================================================================
  // A. BINH KHÍ CẬN CHIẾN CỔ TRUYỀN ĐẠI VIỆT (10 MÓN TẠI LÒ RÈN LÃO TƯỢNG THẦN)
  // =====================================================================
  truong_con_go_lim: {
    id: 'truong_con_go_lim',
    name: 'Trường Côn Gỗ Lim',
    weaponClass: 'Trường Côn Hai Tay',
    damageMult: 0.92,
    postureMult: 1.28,
    reqStr: 11,
    reqDex: 11,
    scaleStr: 'C',
    scaleDex: 'D',
    maxScaleStr: 'B',
    maxScaleDex: 'C',
    reachBonus: 14,
    speedMult: 1.06,
    gripStyle: 'two_hand_staff',
    archetype: 'blunt_flurry',
    archetypeLabel: 'Côn & Song Chùy',
    origin: 'dai_viet',
    price: 950,
    slashColor: '#d99a4e',
    accent: '#d99a4e',
    description: 'Côn dài tiện từ lõi gỗ lim trăm năm khắc vòng đồng, tầm quét rộng và lực chấn phá nội lực dẻo dai.',
    lore: 'Lõi gỗ lim xanh khai thác trên sườn núi Ba Vì, ngâm dầu trẩu ba mùa rồi tiện gọt tỉ mỉ. Tuy không mang lưỡi sắt bén nhưng một cú vụt ngang đủ làm vỡ thế phòng thủ của kẻ địch mặc giáp nặng.',
  },
  te_mi_con_boc_dong: {
    id: 'te_mi_con_boc_dong',
    name: 'Tề Mi Côn Bọc Đồng',
    weaponClass: 'Tề Mi Côn Hai Tay',
    damageMult: 1.02,
    postureMult: 1.22,
    reqStr: 10,
    reqDex: 15,
    scaleStr: 'D',
    scaleDex: 'B',
    reachBonus: 12,
    speedMult: 1.18,
    gripStyle: 'two_hand_staff',
    archetype: 'blunt_flurry',
    archetypeLabel: 'Côn & Song Chùy',
    origin: 'dai_viet',
    price: 1350,
    slashColor: '#f5c762',
    accent: '#f5c762',
    description: 'Côn gỗ cứng thon gọn bọc hai đầu bịt đồng vàng óng, liên hoàn xoay côn cực nhanh và linh hoạt.',
    lore: 'Thứ binh khí chuẩn mực của võ sinh đất Kinh Kỳ, chiều dài vừa ngang chân mày. Hai đầu bịt đồng đúc nguyên khối giúp mỗi nhịp xoay côn tạo ra lực văng sắc gọn tựa gió cuốn.',
  },
  truong_kiem_thang_long: {
    id: 'truong_kiem_thang_long',
    name: 'Trường Kiếm Thăng Long',
    weaponClass: 'Trường Kiếm Cổ Truyền',
    damageMult: 1.08,
    postureMult: 1.08,
    reqStr: 13,
    reqDex: 13,
    scaleStr: 'C',
    scaleDex: 'C',
    reachBonus: 7,
    speedMult: 1.04,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'dai_viet',
    price: 1400,
    slashColor: '#e2e8f0',
    accent: '#e2c278',
    description: 'Kiếm thẳng hai lưỡi rèn theo kiểu quan quân Thăng Long, hộ thủ chạm rồng mạ vàng và tua chỉ đỏ.',
    lore: 'Đúc tại phường rèn cổ phía Nam thành Thăng Long, thân kiếm thẳng tắp sáng ánh bạc lạnh. Ngọn kiếm cân bằng hoàn hảo cho cả đâm lẫn chém, mang khí độ đường hoàng của võ tướng Đại Việt.',
  },
  sieu_truong_kiem_tran_quoc: {
    id: 'sieu_truong_kiem_tran_quoc',
    name: 'Siêu Trường Kiếm Trấn Quốc',
    weaponClass: 'Siêu Trọng Kiếm Hai Tay',
    damageMult: 1.58,
    postureMult: 1.62,
    reqStr: 21,
    reqDex: 12,
    scaleStr: 'A',
    scaleDex: 'D',
    reachBonus: 20,
    speedMult: 0.76,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'dai_viet',
    price: 2800,
    slashColor: '#fbbf24',
    accent: '#fbbf24',
    description: 'Đại kiếm bản cực rộng và dài đồ sộ cầm hai tay, rãnh máu khắc đồng cổ và lực bổ nứt đá long trời.',
    lore: 'Thanh trọng kiếm khổng lồ vốn đặt trước miếu thờ Trấn Quốc để trấn áp yêu ma biên ải. Chỉ những võ giả mang sức mạnh phi phàm mới vác nổi sống thép nặng như đá tảng này lên vai.',
  },
  dao_cong_hau_le: {
    id: 'dao_cong_hau_le',
    name: 'Đao Cong Hậu Lê',
    weaponClass: 'Đơn Đao Cong',
    damageMult: 1.06,
    postureMult: 1.02,
    reqStr: 11,
    reqDex: 14,
    scaleStr: 'D',
    scaleDex: 'B',
    reachBonus: 5,
    speedMult: 1.12,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'dai_viet',
    price: 1300,
    slashColor: '#f87171',
    accent: '#e59866',
    description: 'Chiến đao một lưỡi uốn cong chuẩn mực thời Hậu Lê, chắn tay hình đĩa đồng và chuôi quấn dây đỏ.',
    lore: 'Binh khí phổ biến nhất của kỵ binh và bộ binh thời Lê sơ. Độ cong mềm mại gần mũi đao giúp nhát chém lướt ngọt qua giáp da, rút đao và thu đao chỉ trong chớp mắt.',
  },
  dai_dao_cong_lam_son: {
    id: 'dai_dao_cong_lam_son',
    name: 'Đại Đao Cong Lam Sơn',
    weaponClass: 'Đại Đao Chiến Trận',
    damageMult: 1.44,
    postureMult: 1.48,
    reqStr: 18,
    reqDex: 13,
    scaleStr: 'B',
    scaleDex: 'C',
    reachBonus: 14,
    speedMult: 0.85,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'dai_viet',
    price: 2400,
    slashColor: '#f97316',
    accent: '#f97316',
    description: 'Đại đao bản rộng bụng cong khắc khía sống đao cùng vòng đồng sau chuôi, chém quét tàn bạo.',
    lore: 'Rèn theo mẫu đao phá trận của nghĩa quân núi Lam Sơn năm xưa. Bản thép dày mở rộng ở phần mũi dồn trọn trọng lượng vào điểm va chạm, chém đứt cả cán giáo sắt.',
  },
  truong_dao_can_dai: {
    id: 'truong_dao_can_dai',
    name: 'Trường Đao Cán Dài',
    weaponClass: 'Trường Đao Cán Dài',
    damageMult: 1.22,
    postureMult: 1.32,
    reqStr: 15,
    reqDex: 14,
    scaleStr: 'C',
    scaleDex: 'C',
    reachBonus: 18,
    speedMult: 0.92,
    gripStyle: 'two_hand_polearm',
    archetype: 'polearm',
    archetypeLabel: 'Trường Binh',
    origin: 'dai_viet',
    price: 1850,
    slashColor: '#ef4444',
    accent: '#e07a5f',
    description: 'Cán gỗ sơn then dài nối lưỡi đao thép cong rộng kèm chùm lông ngựa đỏ thẫm, khống chế tầm trung vượt trội.',
    lore: 'Binh khí trứ danh của đội cận vệ cấm quân. Chùm tua đỏ dưới cổ đao không chỉ để nhận diện giữa khói lửa mà còn che khuất hướng ra đòn khiến địch thủ khó lòng đỡ gạt.',
  },
  dai_phu_son_cuoc: {
    id: 'dai_phu_son_cuoc',
    name: 'Đại Phủ Sơn Cước',
    weaponClass: 'Chiến Phủ Hai Tay',
    damageMult: 1.52,
    postureMult: 1.65,
    reqStr: 19,
    reqDex: 9,
    scaleStr: 'A',
    scaleDex: 'D',
    reachBonus: 10,
    speedMult: 0.8,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'dai_viet',
    price: 2200,
    slashColor: '#cbd5e1',
    accent: '#94a3b8',
    description: 'Rìu chiến bán nguyệt đầu sắt đen dày đặc gắn cán gỗ tần bì gia cố đai sắt, chuyên nghiền nát nội lực.',
    lore: 'Lưỡi phủ nặng trịch rèn từ sắt núi vùng Tây Bắc, vốn dùng để đốn hạ cổ mộc hóa tinh trong rừng sâu. Một cú bổ từ trên cao đủ khiến yêu ma khổng lồ phải quỵ gối.',
  },
  truong_thuong_bach_dang: {
    id: 'truong_thuong_bach_dang',
    name: 'Trường Thương Bạch Đằng',
    weaponClass: 'Trường Thương Hai Tay',
    damageMult: 1.12,
    postureMult: 1.14,
    reqStr: 11,
    reqDex: 16,
    scaleStr: 'D',
    scaleDex: 'B',
    reachBonus: 24,
    speedMult: 1.08,
    gripStyle: 'two_hand_polearm',
    archetype: 'polearm',
    archetypeLabel: 'Trường Binh',
    origin: 'dai_viet',
    price: 1650,
    slashColor: '#fca5a5',
    accent: '#f87171',
    description: 'Ngọn thương siêu dài mũi lá liễu thép sáng, cổ bọc đồng vàng và tua đỏ rực, đâm xuyên từ khoảng cách cực xa.',
    lore: 'Phỏng theo binh khí thủy quân trên dòng Bạch Đằng giang. Thân thương dài thẳng tắp và dẻo dai, cho phép võ giả tung mũi đâm chí mạng trước khi đối thủ kịp áp sát.',
  },
  song_chuy_dong_co: {
    id: 'song_chuy_dong_co',
    name: 'Song Chùy Đồng Cổ',
    weaponClass: 'Song Chùy Hai Tay',
    damageMult: 1.18,
    postureMult: 1.38,
    reqStr: 16,
    reqDex: 11,
    scaleStr: 'B',
    scaleDex: 'D',
    reachBonus: 2,
    speedMult: 0.94,
    gripStyle: 'dual_wield',
    archetype: 'blunt_flurry',
    archetypeLabel: 'Côn & Song Chùy',
    origin: 'dai_viet',
    price: 1900,
    slashColor: '#eab308',
    accent: '#eab308',
    description: 'Cặp chùy đồng cổ có múi khía cầm đủ cả hai tay trái và phải, dồn dập đập nát giáp trụ và thế phòng thủ.',
    lore: 'Đúc từ đồng thau pha thiếc theo cổ pháp Đông Sơn, trên đầu chùy còn hằn hoa văn tia mặt trời. Khi vung cả song chùy liên tiếp, từng hồi va đập vang rền tựa trống trận.',
  },

  // =====================================================================
  // B. BINH KHÍ NGOẠI BANG DU NHẬP (4 MÓN TẠI LÒ RÈN LÃO TƯỢNG THẦN)
  // =====================================================================
  trong_kiem_claymore: {
    id: 'trong_kiem_claymore',
    name: 'Trọng Kiếm Claymore',
    weaponClass: 'Trọng Kiếm Âu Châu',
    damageMult: 1.32,
    postureMult: 1.44,
    reqStr: 18,
    reqDex: 12,
    scaleStr: 'B',
    scaleDex: 'C',
    reachBonus: 16,
    speedMult: 0.86,
    gripStyle: 'two_hand_heavy',
    archetype: 'greatsword',
    archetypeLabel: 'Trọng Kiếm & Đại Đao',
    origin: 'ngoai_bang',
    price: 2500,
    slashColor: '#cbd5e1',
    accent: '#93c5fd',
    description: 'Đại kiếm hai tay xứ Bắc Âu với chắn tay chữ V chếch xuống kết thúc bằng bốn lá sắt và đốc quấn da.',
    lore: 'Trôi dạt vào thương cảng Phố Hiến theo một chiến thuyền gặp bão phương Tây rồi được Lão Tượng Thần phục chế. Tầm chém quét rộng và đòn đâm thẳng đều uy mãnh phi thường.',
  },
  doan_kiem_rapier: {
    id: 'doan_kiem_rapier',
    name: 'Đoản Kiếm Rapier',
    weaponClass: 'Thích Kiếm Âu Châu',
    damageMult: 1.04,
    postureMult: 0.94,
    reqStr: 9,
    reqDex: 17,
    scaleStr: 'D',
    scaleDex: 'A',
    reachBonus: 11,
    speedMult: 1.24,
    gripStyle: 'rapier',
    archetype: 'rapier',
    archetypeLabel: 'Đoản Kiếm',
    origin: 'ngoai_bang',
    price: 1950,
    slashColor: '#e0f2fe',
    accent: '#7dd3fc',
    description: 'Lưỡi thích kiếm mảnh như kim cùng hộ thủ lồng sắt uốn lượn tinh xảo, tung loạt đâm xuyên chớp nhoáng.',
    lore: 'Bảo kiếm hộ thân của một kiếm khách Tây Dương lưu lạc đất Nam. Thân thép mảnh khảnh nhưng đàn hồi lạ thường, chuyên tìm kẽ hở giáp trụ mà đâm xuyên trong tích tắc.',
  },
  thai_dao_uchigatana: {
    id: 'thai_dao_uchigatana',
    name: 'Thái Đao Uchigatana',
    weaponClass: 'Thái Đao Đông Doanh',
    damageMult: 1.14,
    postureMult: 1.08,
    reqStr: 11,
    reqDex: 16,
    scaleStr: 'D',
    scaleDex: 'B',
    reachBonus: 10,
    speedMult: 1.16,
    gripStyle: 'one_hand',
    archetype: 'katana',
    archetypeLabel: 'Thái Đao',
    origin: 'ngoai_bang',
    price: 2100,
    slashColor: '#f1f5f9',
    accent: '#e2e8f0',
    description: 'Thái đao Đông Doanh lưỡi thon cong sắc lạnh, chuôi quấn dây đen hình trám và chắn tay tròn bằng sắt.',
    lore: 'Được rèn gấp thép nhiều lớp theo bí pháp xứ Phù Tang, đường vân tôi lửa chạy dọc lưỡi đao sắc như nước thu. Nhịp chém nhanh gọn, lạnh lùng và đầy chuẩn xác.',
  },
  truong_thai_dao_washing_pole: {
    id: 'truong_thai_dao_washing_pole',
    name: 'Trường Thái Đao Washing Pole',
    weaponClass: 'Trường Thái Đao (Nodachi)',
    damageMult: 1.22,
    postureMult: 1.18,
    reqStr: 14,
    reqDex: 19,
    scaleStr: 'D',
    scaleDex: 'A',
    reachBonus: 26,
    speedMult: 1.04,
    gripStyle: 'long_katana',
    archetype: 'katana',
    archetypeLabel: 'Thái Đao',
    origin: 'ngoai_bang',
    price: 2900,
    slashColor: '#f8fafc',
    accent: '#fde68a',
    description: 'Thanh Trường Thái Đao dài dị thường tựa cây sào phơi, lưỡi mảnh vươn xa vượt trội mọi đao kiếm thông thường.',
    lore: 'Kỳ binh huyền thoại đến từ phương Đông, dài quá thân người đến mức tưởng chừng không thể vung nổi. Nhưng trong tay bậc thầy Khéo Léo, mỗi nhát chém kéo dài quét sạch kẻ thù từ xa tít.',
  },
  than_kich_tran_thuy: {
    id: 'than_kich_tran_thuy',
    name: 'Thần Kích Trấn Thủy',
    weaponClass: 'Thần Kích Đinh Ba · Đúc Linh Hồn',
    damageMult: 1.17,
    postureMult: 1.12,
    reqStr: 15,
    reqDex: 17,
    reqInt: 16,
    scaleStr: 'C',
    scaleDex: 'B',
    scaleInt: 'B',
    reachBonus: 22,
    speedMult: 0.98,
    gripStyle: 'two_hand_polearm',
    archetype: 'polearm',
    archetypeLabel: 'Trường Binh',
    origin: 'dai_viet',
    slashColor: '#22d3ee',
    accent: '#67e8f9',
    description:
      'Thần kích đinh ba đúc từ Tàn Tro Thủy Tinh, ba mũi thương đồng ngọc bích cuộn trào thủy khí thâm trầm có thể xẻ đôi cuồng lưu và chấn vỡ thế thủ kẻ địch từ tầm xa.',
    lore: 'Tương truyền là binh khí trấn hải của vị Long Vương vùng cửa biển trước khi sa vào hắc ám. Qua tay Lão Tượng Thần tôi luyện cùng Than Hồng Ngàn Năm, tà khí đã lắng xuống chỉ còn lại uy lực khuấy biển dời sông.',
  },
  truong_thuong_thiet_hoa: {
    id: 'truong_thuong_thiet_hoa',
    name: 'Trường Thương Thiết Hỏa – Xích Long',
    weaponClass: 'Trường Thương Hỏa Thép',
    damageMult: 1.09,
    postureMult: 1.06,
    reqStr: 15,
    reqDex: 16,
    scaleStr: 'C',
    scaleDex: 'A',
    reachBonus: 24,
    speedMult: 1.0,
    gripStyle: 'two_hand_polearm',
    archetype: 'polearm',
    archetypeLabel: 'Trường Binh',
    origin: 'dai_viet',
    slashColor: '#f97316',
    accent: '#fb923c',
    description:
      'Ngọn trường thương thiết hỏa trấn giữ Mộ Cổ Tướng Quân, mũi thương chạm hình Xích Long luôn nung đỏ dương hỏa khiến từng đường đâm xuyên để lại tàn lửa thiêu đốt.',
    lore: 'Binh khí bảo vệ lăng tẩm của vị danh tướng Đại Việt xưa trong Hầm Tro Ngàn Năm. Sau bao thế kỷ nằm cạnh lò than đá ong, cốt thép thân thương đã thấm trọn hỏa khí thuần dương, mỗi nhát đâm vút đi tựa rồng đỏ phóng lửa giữa màn đêm.',
  },
  thien_thanh_phap_kiem: {
    id: 'thien_thanh_phap_kiem',
    name: 'Thiên Thanh Pháp Kiếm',
    weaponClass: 'Pháp Kiếm Linh Căn',
    damageMult: 1.06,
    postureMult: 1.0,
    reqStr: 9,
    reqDex: 10,
    reqInt: 18,
    scaleStr: 'E',
    scaleDex: 'D',
    scaleInt: 'A',
    maxScaleInt: 'S',
    reachBonus: 9,
    speedMult: 1.08,
    gripStyle: 'one_hand',
    archetype: 'balanced_blade',
    archetypeLabel: 'Kiếm & Đao Cân Bằng',
    origin: 'dai_viet',
    price: 1600,
    slashColor: '#38bdf8',
    accent: '#7dd3fc',
    description:
      'Thanh pháp kiếm rèn từ ngọc thạch thiên thanh và hàn thiết núi Tản, cộng hưởng trực tiếp theo Linh Căn mà chẳng hao Linh Lực khi đánh thường [J]; Đánh Mạnh [U] phóng luồng kiếm khí thiên thanh cắt ngang tầm trung.',
    lore: 'Tương truyền được đạo gia phương Nam luyện thành trên đỉnh Ba Vì dưới ánh trăng thu để trừ tà mà không cần nặng nề binh giáp. Thân kiếm nhẹ bẫng như sương mai, hễ người cầm hội tụ linh khí liền tỏa hàn quang xanh biếc.',
  },
};

export function getWeaponArchetype(weaponId: WeaponId): WeaponArchetype {
  return WEAPON_DEFINITIONS[weaponId]?.archetype ?? 'balanced_blade';
}

// 6 Distinct Weapon Archetype Movesets (Combo J1->J2->J3 + Heavy [U])
export function getWeaponAttackMoveSpec(
  weaponId: WeaponId,
  comboStep: 1 | 2 | 3,
  isHeavy: boolean,
): WeaponAttackMoveSpec {
  const archetype = getWeaponArchetype(weaponId);
  const isWashingPole = weaponId === 'truong_thai_dao_washing_pole';
  const isSpear =
    weaponId === 'truong_thuong_bach_dang' ||
    weaponId === 'than_kich_tran_thuy' ||
    weaponId === 'truong_thuong_thiet_hoa';

  switch (archetype) {
    case 'katana': {
      const washingPoleReach = isWashingPole ? 1.45 : 1.08;
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'dash_horizontal',
          moveLabel: 'Lướt Chém Ngang Tầm Xa',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: isWashingPole ? 255 : 235,
          staminaCost: 30,
          reachMult: washingPoleReach,
          damageMult: 1.12,
          postureMult: 1.1,
          knockbackX: 115,
          spawnAfterimage: true,
          windupDurationSec: 0.46,
          strikeDurationSec: 0.36,
        };
      }
      if (comboStep === 1) {
        return {
          archetype,
          moveKind: 'iaijutsu_draw',
          moveLabel: 'Cư Hợp Trảm',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 98,
          staminaCost: 12,
          reachMult: isWashingPole ? 1.38 : 1.05,
          damageMult: 1.04,
          postureMult: 1.0,
        };
      }
      if (comboStep === 2) {
        return {
          archetype,
          moveKind: 'vertical_down',
          moveLabel: 'Trực Trảm Bổ Dọc',
          slashStyle: 'vertical_arc',
          stepImpulseX: 60,
          staminaCost: 13,
          reachMult: isWashingPole ? 1.32 : 1.0,
          damageMult: 1.06,
          postureMult: 1.05,
        };
      }
      return {
        archetype,
        moveKind: 'double_cross',
        moveLabel: 'Song Trảm Chéo Ngang',
        slashStyle: 'horizontal_double',
        stepImpulseX: 92,
        staminaCost: 17,
        reachMult: isWashingPole ? 1.42 : 1.08,
        damageMult: 0.62, // Hits TWICE for 1.24x total rapid double cross-slash!
        postureMult: 0.68,
        doubleHit: true,
      };
    }

    case 'greatsword': {
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'earth_smash',
          moveLabel: 'Bổ Chấn Địa Long Trời',
          slashStyle: 'vertical_arc',
          stepImpulseX: 118,
          staminaCost: 38,
          reachMult: 1.22,
          damageMult: 1.18,
          postureMult: 1.55,
          knockbackX: 165,
          groundSlamDust: true,
          windupDurationSec: 0.68,
          strikeDurationSec: 0.44,
        };
      }
      if (comboStep === 1) {
        return {
          archetype,
          moveKind: 'horizontal_slash',
          moveLabel: 'Quét Ngang Trọng Lực',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 56,
          staminaCost: 16,
          reachMult: 1.16,
          damageMult: 1.05,
          postureMult: 1.18,
        };
      }
      if (comboStep === 2) {
        return {
          archetype,
          moveKind: 'horizontal_reverse',
          moveLabel: 'Quét Ngang Nghịch Đao',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 64,
          staminaCost: 17,
          reachMult: 1.18,
          damageMult: 1.08,
          postureMult: 1.22,
        };
      }
      return {
        archetype,
        moveKind: 'overhead_slam',
        moveLabel: 'Bổ Dọc Nghiền Nát',
        slashStyle: 'vertical_arc',
        stepImpulseX: 88,
        staminaCost: 22,
        reachMult: 1.14,
        damageMult: 1.14,
        postureMult: 1.38,
        groundSlamDust: true,
      };
    }

    case 'polearm': {
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'spin_360_sweep',
          moveLabel: 'Quét Ngang 360° Toàn Vòng',
          slashStyle: 'spin_360',
          stepImpulseX: 55,
          staminaCost: 34,
          reachMult: 1.24,
          damageMult: 1.08,
          postureMult: 1.28,
          is360: true,
          knockbackX: 215,
          windupDurationSec: 0.52,
          strikeDurationSec: 0.42,
        };
      }
      if (isSpear) {
        // Trường Thương Bạch Đằng: 3 Long-Range Horizontal Thrusts!
        return {
          archetype,
          moveKind: 'thrust',
          moveLabel:
            comboStep === 1
              ? 'Trường Thương Đâm Thẳng'
              : comboStep === 2
                ? 'Liên Hoàn Đâm Xuyên'
                : 'Độc Long Phá Trận',
          slashStyle: 'thrust_cone',
          stepImpulseX: comboStep === 3 ? 112 : 68,
          staminaCost: comboStep === 3 ? 18 : 12,
          reachMult: comboStep === 3 ? 1.34 : 1.22,
          damageMult: comboStep === 3 ? 1.1 : 1.0,
          postureMult: 1.06,
        };
      }
      // Trường Đao Cán Dài: Wide Horizontal Pole-Sweeps & Thrusts!
      if (comboStep === 2) {
        return {
          archetype,
          moveKind: 'thrust',
          moveLabel: 'Trường Đao Đâm Xuyên',
          slashStyle: 'thrust_cone',
          stepImpulseX: 84,
          staminaCost: 14,
          reachMult: 1.25,
          damageMult: 1.06,
          postureMult: 1.08,
        };
      }
      return {
        archetype,
        moveKind: comboStep === 1 ? 'horizontal_slash' : 'horizontal_reverse',
        moveLabel: comboStep === 1 ? 'Quét Ngang Cán Dài' : 'Hồi Mã Quét Ngang',
        slashStyle: 'horizontal_ellipse',
        stepImpulseX: comboStep === 3 ? 96 : 64,
        staminaCost: comboStep === 3 ? 19 : 14,
        reachMult: 1.2,
        damageMult: 1.05,
        postureMult: 1.15,
      };
    }

    case 'blunt_flurry': {
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'leap_blunt_slam',
          moveLabel: 'Nhảy Bổ Đập Choáng',
          slashStyle: 'vertical_arc',
          stepImpulseX: 158,
          leapVy: -178,
          staminaCost: 34,
          reachMult: 1.12,
          damageMult: 1.1,
          postureMult: 1.52,
          knockbackX: 135,
          stunSec: 0.95,
          groundSlamDust: true,
          windupDurationSec: 0.44,
          strikeDurationSec: 0.46,
        };
      }
      if (comboStep === 1) {
        return {
          archetype,
          moveKind: 'horizontal_slash',
          moveLabel: 'Vụt Ngang Phá Thế',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 66,
          staminaCost: 12,
          reachMult: 1.06,
          damageMult: 0.98,
          postureMult: 1.35,
        };
      }
      if (comboStep === 2) {
        return {
          archetype,
          moveKind: 'horizontal_reverse',
          moveLabel: 'Vụt Ngược Chấn Lực',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 74,
          staminaCost: 12,
          reachMult: 1.08,
          damageMult: 1.0,
          postureMult: 1.38,
        };
      }
      return {
        archetype,
        moveKind: 'double_cross',
        moveLabel: 'Liên Hoàn Vụt Ngang',
        slashStyle: 'horizontal_double',
        stepImpulseX: 92,
        staminaCost: 16,
        reachMult: 1.1,
        damageMult: 0.62, // 2 rapid blunt strikes draining massive posture!
        postureMult: 0.88,
        doubleHit: true,
      };
    }

    case 'rapier': {
      if (isHeavy) {
        return {
          archetype,
          moveKind: 'counter_piercing_lunge',
          moveLabel: 'Đột Kích Xuyên Phá',
          slashStyle: 'thrust_cone',
          stepImpulseX: 252,
          staminaCost: 24,
          reachMult: 1.34,
          damageMult: 1.12,
          postureMult: 1.05,
          guardPierceBonus: 0.3,
          counterDamageMult: 1.45,
          spawnAfterimage: true,
          windupDurationSec: 0.38,
          strikeDurationSec: 0.34,
        };
      }
      return {
        archetype,
        moveKind: 'needle_thrust',
        moveLabel:
          comboStep === 1
            ? 'Nhất Châm Xuyên Giáp'
            : comboStep === 2
              ? 'Nhị Châm Liên Kích'
              : 'Tam Châm Phá Tuyệt',
        slashStyle: 'thrust_cone',
        stepImpulseX: comboStep === 3 ? 98 : 66,
        staminaCost: comboStep === 3 ? 11 : 8, // Ultra-low stamina cost!
        reachMult: comboStep === 3 ? 1.24 : 1.14,
        damageMult: comboStep === 3 ? 1.06 : 0.96,
        postureMult: 0.92,
      };
    }

    case 'balanced_blade':
    default: {
      if (isHeavy) {
        return {
          archetype: 'balanced_blade',
          moveKind: 'armor_piercing_thrust',
          moveLabel: 'Đâm Xuyên Phá Giáp',
          slashStyle: 'thrust_cone',
          stepImpulseX: 198,
          staminaCost: 32,
          reachMult: 1.22,
          damageMult: 1.14,
          postureMult: 1.22,
          guardPierceBonus: 0.32,
          knockbackX: 130,
          windupDurationSec: 0.54,
          strikeDurationSec: 0.38,
        };
      }
      if (comboStep === 1) {
        return {
          archetype: 'balanced_blade',
          moveKind: 'horizontal_slash',
          moveLabel: 'Hoành Trảm (Chém Ngang)',
          slashStyle: 'horizontal_ellipse',
          stepImpulseX: 64,
          staminaCost: 13,
          reachMult: 1.06,
          damageMult: 1.0,
          postureMult: 1.0,
        };
      }
      if (comboStep === 2) {
        return {
          archetype: 'balanced_blade',
          moveKind: 'diagonal_up',
          moveLabel: 'Chém Chéo Hất Ngược',
          slashStyle: 'diagonal_up',
          stepImpulseX: 58,
          staminaCost: 13,
          reachMult: 1.02,
          damageMult: 1.02,
          postureMult: 1.04,
        };
      }
      return {
        archetype: 'balanced_blade',
        moveKind: 'spin_horizontal',
        moveLabel: 'Xoay Người Chém Ngang',
        slashStyle: 'spin_360',
        stepImpulseX: 112,
        staminaCost: 19,
        reachMult: 1.18,
        damageMult: 1.08,
        postureMult: 1.16,
      };
    }
  }
}

export const WEAPON_ORDER: WeaponId[] = [
  'huyet_linh_dao',
  'muoi_dong_vong_tinh',
  'huyet_nha_dao',
  'song_phu_loi_nguc',
  'truong_con_go_lim',
  'te_mi_con_boc_dong',
  'truong_kiem_thang_long',
  'sieu_truong_kiem_tran_quoc',
  'dao_cong_hau_le',
  'dai_dao_cong_lam_son',
  'truong_dao_can_dai',
  'dai_phu_son_cuoc',
  'truong_thuong_bach_dang',
  'song_chuy_dong_co',
  'trong_kiem_claymore',
  'doan_kiem_rapier',
  'thai_dao_uchigatana',
  'truong_thai_dao_washing_pole',
  'than_kich_tran_thuy',
  'truong_thuong_thiet_hoa',
  'thien_thanh_phap_kiem',
];

export const SHOP_WEAPON_ORDER: WeaponId[] = [
  'thien_thanh_phap_kiem',
  'truong_con_go_lim',
  'te_mi_con_boc_dong',
  'truong_kiem_thang_long',
  'sieu_truong_kiem_tran_quoc',
  'dao_cong_hau_le',
  'dai_dao_cong_lam_son',
  'truong_dao_can_dai',
  'dai_phu_son_cuoc',
  'truong_thuong_bach_dang',
  'song_chuy_dong_co',
  'trong_kiem_claymore',
  'doan_kiem_rapier',
  'thai_dao_uchigatana',
  'truong_thai_dao_washing_pole',
];

export const RANGED_WEAPON_DEFINITIONS: Record<RangedWeaponId, RangedWeaponDefinition> = {
  sung_hoa_mai: {
    id: 'sung_hoa_mai',
    name: 'Súng Hỏa Mai',
    weaponClass: 'Hỏa Khí Nhẹ · Phản Đòn',
    rangedKind: 'flintlock',
    canGunParry: true,
    manaCost: GUN_MANA_COST,
    cooldown: GUN_COOLDOWN_SEC,
    baseDamage: GUN_BASE_DAMAGE,
    postureDamage: 16,
    projectileKind: 'flintlock_bullet',
    projectileSpeed: 560,
    reqStr: 10,
    reqDex: 10,
    scaleStr: '-',
    scaleDex: 'C',
    scaleInt: 'C',
    accent: '#ffd27d',
    description:
      'Binh khí viễn chiến duy nhất có thể khai hỏa Phản Đòn trong chớp mắt, đánh choáng tức thì kẻ địch đang vung đòn; cộng hưởng cùng Khéo Léo lẫn Linh Căn và chấn phá mạnh Nội Lực khi bắn cắt đòn địch.',
    lore: 'Khẩu hỏa mai nòng sắt ngắn rèn theo kiểu Đại Việt do Linh Hồn Kỵ Sĩ Vô Danh trao lại. Viên đạn linh hỏa bắn ra gọn ghẽ theo nhịp tâm ý, sinh ra để cắt đứt thế tấn công hung hãn của yêu tà.',
  },
  cung_sung_trau: {
    id: 'cung_sung_trau',
    name: 'Cung Sừng Trâu Đại Việt',
    weaponClass: 'Chiến Cung · Không Phản Đòn',
    rangedKind: 'bow',
    canGunParry: false,
    manaCost: 20,
    cooldown: 0.68,
    baseDamage: 66,
    postureDamage: 26,
    projectileKind: 'player_arrow',
    projectileSpeed: 420,
    projectileGravity: 280,
    reqStr: 11,
    reqDex: 14,
    scaleStr: 'D',
    scaleDex: 'B',
    price: 1450,
    accent: '#f5b041',
    description:
      'Không Thể Phản Đòn · Phóng mũi tên gỗ bọc thép theo đường cong sắc bén, uy lực vượt xa hỏa mai thông thường và đặc biệt tương hợp với bậc cao thủ Khéo Léo.',
    lore: 'Cánh cung ghép từ sừng trâu nước đàn hồi kết hợp gân hươu rừng Tản Viên. Từng tiếng dây cung bật lên gọn ghẽ, phóng mũi tên bay vút xé gió xuyên thủng giáp địch.',
  },
  truong_cung_san_yeu: {
    id: 'truong_cung_san_yeu',
    name: 'Trường Cung Săn Yêu',
    weaponClass: 'Trọng Cung Xuyên Thấu · Không Phản Đòn',
    rangedKind: 'bow',
    canGunParry: false,
    manaCost: 24,
    cooldown: 0.86,
    baseDamage: 88,
    postureDamage: 40,
    projectileKind: 'player_heavy_arrow',
    projectileSpeed: 490,
    projectileGravity: 210,
    piercing: true,
    knockback: 45,
    reqStr: 16,
    reqDex: 16,
    scaleStr: 'C',
    scaleDex: 'B',
    price: 2250,
    accent: '#6ee7b7',
    description:
      'Không Thể Phản Đòn · Bắn tiễn thép lớn xuyên thấu nhiều kẻ địch liên tiếp theo quỹ đạo vòng cung căng mạnh, sức xuyên phá kinh người.',
    lore: 'Cây trường cung cao quá đầu người của thợ săn yêu thú núi Ba Vì. Lực kéo nặng nề đòi hỏi cả Sức Mạnh lẫn Khéo Léo, nhưng mũi tên rèn thép phóng ra có thể xuyên liền hai thân giáp.',
  },
  sung_hoa_mai_nong_dai: {
    id: 'sung_hoa_mai_nong_dai',
    name: 'Súng Hỏa Mai Nòng Dài (Thần Công Cá Nhân)',
    weaponClass: 'Trọng Hỏa Mai · Không Phản Đòn',
    rangedKind: 'arquebus',
    canGunParry: false,
    manaCost: 26,
    cooldown: 1.05,
    baseDamage: 102,
    postureDamage: 54,
    projectileKind: 'heavy_slug',
    projectileSpeed: 540,
    knockback: 95,
    reqStr: 15,
    reqDex: 14,
    scaleStr: 'C',
    scaleDex: 'B',
    price: 2600,
    accent: '#fb923c',
    description:
      'Không Thể Phản Đòn · Nòng hỏa mai siêu dài bắn viên đạn chì hạng nặng kéo vệt khói dày, đẩy lùi mãnh liệt và mang sức công phá kinh thiên động địa.',
    lore: 'Cải tiến từ thần cơ hỏa sang thời Hồ – Lê, nòng đồng dài gần sáu thước nén gấp đôi thuốc súng. Mỗi phát nổ rung chuyển mặt đất, thổi bay hàng phòng ngự của tà binh từ tầm xa.',
  },
  sung_hai_nong_tay_duong: {
    id: 'sung_hai_nong_tay_duong',
    name: 'Súng Hỏa Mai Hai Nòng Tây Dương',
    weaponClass: 'Song Nòng Hạng Nặng · Không Phản Đòn',
    rangedKind: 'arquebus',
    canGunParry: false,
    manaCost: 30,
    cooldown: 1.25,
    baseDamage: 62,
    postureDamage: 38,
    projectileKind: 'heavy_slug',
    projectileSpeed: 510,
    projectileCount: 2,
    knockback: 115,
    reqStr: 17,
    reqDex: 15,
    scaleStr: 'C',
    scaleDex: 'B',
    price: 3200,
    accent: '#f87171',
    description:
      'Không Thể Phản Đòn · Song nòng đồng thời khai hỏa loạt đạn chì hạng nặng cùng luồng khói lửa cuồng bạo, sức công phá hủy diệt kèm lực hất văng kinh hồn.',
    lore: 'Khẩu súng hai nòng hạng nặng chế tác bởi thợ súng Bồ Đào Nha từng ghé thương cảng Đại Việt, được Lão Tượng Thần gia cố thêm nòng thép thần thiết để bắn đạn chì phá giáp yêu ma.',
  },
};

export const RANGED_WEAPON_ORDER: RangedWeaponId[] = [
  'sung_hoa_mai',
  'cung_sung_trau',
  'truong_cung_san_yeu',
  'sung_hoa_mai_nong_dai',
  'sung_hai_nong_tay_duong',
];

export const SHOP_RANGED_ORDER: RangedWeaponId[] = [
  'cung_sung_trau',
  'truong_cung_san_yeu',
  'sung_hoa_mai_nong_dai',
  'sung_hai_nong_tay_duong',
];

export const SPELL_DEFINITIONS: Record<SpellId, SpellDefinition> = {
  bua_hoa_nguc: {
    id: 'bua_hoa_nguc',
    name: 'Bùa Hỏa Ngục',
    school: 'Hỏa Đạo Phù Lục',
    reqInt: 0,
    manaCost: 28,
    cooldown: 0.95,
    baseDamage: 16,
    postureDamage: 12,
    accent: '#ff6a2b',
    description:
      'Phóng lá phù chu sa cháy nhẹ theo gió, gieo ngọn lửa dương cương âm ỉ đốt cháy cỏ cây khô cùng huyết nhục.',
    lore: 'Lá bùa giấy vàng vẽ bằng chu sa cổ do Ông Lão Quét Lá bí ẩn trao lại nơi bậc thềm Nam Thiên Môn. Lửa phù tuy khiêm nhường, chẳng sánh nổi liệt diễm thiên đình, song đủ sức bén vào cành khô rễ mục giữa chốn u minh.',
  },
  bua_vong_tinh: {
    id: 'bua_vong_tinh',
    name: 'Bùa Vong Tình',
    school: 'U Minh Sương Thuật',
    reqInt: 16,
    manaCost: 24,
    cooldown: 0.9,
    baseDamage: 26,
    postureDamage: 62,
    accent: '#4ade80',
    description: 'Thả làn sương lục bích Vong Tình làm kẻ địch trì trệ và sụp đổ thế phòng ngự nhanh chóng.',
    lore: 'Luyện hóa từ làn khói lạnh nơi vạc canh Mạnh Bà. Kẻ trúng phải màn sương lục sẽ rơi vào cơn mê man thoáng chốc, tay chân rã rời không còn giữ nổi thế thủ trước lưỡi đao.',
  },
  hoa_nguc_xung_kich: {
    id: 'hoa_nguc_xung_kich',
    name: 'Hỏa Ngục Xung Kích',
    school: 'Huyết Hỏa Độn Pháp',
    reqInt: 18,
    manaCost: 28,
    cooldown: 1.05,
    baseDamage: 52,
    postureDamage: 38,
    accent: '#fb7185',
    description: 'Hóa thân thành vệt huyết hỏa lao vút về phía trước, thiêu rụi mọi yêu tà chắn lối.',
    lore: 'Bí thuật mô phỏng bước phi nước đại rực lửa của Huyết Mã nơi đáy sông Địa Ngục. Trong chớp mắt, kiếm sĩ bọc mình trong liệt diễm đỏ thẫm rồi xuyên thủng hàng ngũ địch như mũi tên lửa.',
  },
  thien_loi_giang_the: {
    id: 'thien_loi_giang_the',
    name: 'Thiên Lôi Giáng Thế',
    school: 'Hắc Kim Lôi Pháp',
    reqInt: 20,
    manaCost: 34,
    cooldown: 1.35,
    baseDamage: 72,
    postureDamage: 56,
    accent: '#c084fc',
    description: 'Triệu gọi cột hắc kim thiên lôi từ tầng mây giáng thẳng xuống đầu kẻ địch phía trước.',
    lore: 'Thần lôi từng trấn giữ Nam Thiên Môn nay bị phong ấn vào phù ấn hắc kim bởi bàn tay Lão Tượng Thần. Khi niệm chú, tầng không lập tức rền vang và một tia sét đen vàng xé mây bổ xuống.',
  },
  thuy_long_cuong_no: {
    id: 'thuy_long_cuong_no',
    name: 'Thủy Long Cuồng Nộ',
    school: 'Hải Triều Long Pháp',
    reqInt: 22,
    manaCost: 34,
    cooldown: 1.25,
    baseDamage: 76,
    postureDamage: 60,
    accent: '#22d3ee',
    description:
      'Triệu gọi thủy long ngọc bích cuộn trào lao vút về phía trước, càn quét yêu tà và đánh tan thế thủ trong luồng sóng dữ.',
    lore: 'Đạo pháp cổ xưa kết tụ từ Tàn Tro Thủy Tinh dưới lòng đầm Bạch Đằng. Dòng linh thủy mang theo cơn thịnh nộ nghìn năm của Long Vương, hóa thành đầu rồng nước nuốt chửng kẻ cản đường.',
  },
  kim_cang_phu: {
    id: 'kim_cang_phu',
    name: 'Kim Cang Hộ Thể Phù',
    school: 'Đạo Gia Hộ Thể Phù',
    reqInt: 12,
    manaCost: 24,
    cooldown: 1.1,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#f5b83d',
    description:
      'Tụng quyết khai mở chuông vàng Kim Cang bao bọc quanh thân, tiêu giảm đáng kể trọng thương từ đòn đánh của yêu ma và giữ vững thân pháp không bị xô ngã trước những cú chém thường.',
    lore: 'Đạo phù vẽ bằng phấn vàng trên lụa mộc của bậc chân nhân thời Lê trung hưng, cất giấu nơi gác chuông cổ trầm mình giữa biển nước. Hễ dẫn chân khí niệm chú, hư ảnh chuông đồng Kim Cang lập tức hiện hình che chở nhục thân trước đao kiếm.',
  },
  than_hanh_phu: {
    id: 'than_hanh_phu',
    name: 'Thần Hành Phong Phù',
    school: 'Dân Gian Độn Phong Phù',
    reqInt: 11,
    manaCost: 20,
    cooldown: 0.95,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#34d399',
    description:
      'Dán lá phong phù vào ống chân để mượn ngọn gió ngàn sơn cước, khiến bước chạy nhẹ tênh như chim én, thân pháp né tránh linh hoạt vượt bậc và phục hồi thể lực mau lẹ.',
    lore: 'Lá phù cổ truyền trong giới đạo sĩ và nghĩa binh đất Bắc, vẽ bằng mực tùng yên pha sương mai trên giấy dó mỏng. Tương truyền kẻ dán phù này dưới gót giày có thể đạp sóng lướt gió, băng qua bãi cọc trùng điệp trong chớp mắt.',
  },
  tran_ta_chu: {
    id: 'tran_ta_chu',
    name: 'Trấn Tà Chu Sa Chú',
    school: 'Chu Sa Trừ Tà Phù',
    reqInt: 16,
    manaCost: 24,
    cooldown: 0.85,
    baseDamage: 34,
    postureDamage: 72,
    accent: '#ef4444',
    description:
      'Phóng đạo ấn chu sa rực đỏ xé tan màn âm khí, giáng lực chấn động cực mạnh làm sụp đổ Nội Lực địch thủ và khu trục dữ dội các loài Âm Linh, Oan Hồn cùng tà ma cõi tối.',
    lore: 'Pháp ấn trừ tà lâu đời của pháp sư Đại Việt, điểm mực chu sa trộn tro hương miếu cổ lên lá phù đỏ thắm. Khi xuất ấn giữa chốn đầm lầy âm u, luồng chính khí đỏ rực nổ vang khiến oan hồn tán loạn, thế thủ tan tành.',
  },
  thach_cam_chan_hon: {
    id: 'thach_cam_chan_hon',
    name: 'Thạch Cầm Chấn Hồn Khúc',
    school: 'Cổ Nhạc Ngũ Cung',
    reqInt: 18,
    manaCost: 26,
    cooldown: 1.05,
    baseDamage: 38,
    postureDamage: 82,
    accent: '#2dd4bf',
    description:
      'Khởi phát luồng sóng âm đàn đá lan tỏa bốn phía, đẩy lùi mọi kẻ địch áp sát, đánh rúng động nặng nề Nội Lực đối phương đồng thời gột sạch độc khí Ăn Mòn Hắc Thủy quanh thân.',
    lore: 'Tuyệt khúc trấn thủy truyền từ bàn tay Mạc Thanh Âm nơi hang đá cổ. Tiếng vang thuần khiết của thanh đá ngàn năm không chỉ làm tan tác đội hình yêu ma mà còn khuấy sạch lớp chướng thủy bám lấy gân cốt.',
  },
  thanh_tam_tinh_thuy: {
    id: 'thanh_tam_tinh_thuy',
    name: 'Thanh Tâm Tĩnh Thủy Khúc',
    school: 'Cổ Nhạc Dưỡng Linh',
    reqInt: 11,
    manaCost: 18,
    cooldown: 1.25,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#67e8f9',
    description:
      'Ngân lên khúc cầm tĩnh lặng giúp tức thì hóa giải mọi tai ách độc chướng, bỏng lửa hay mù mờ tâm trí đang đeo bám, đồng thời khơi dòng linh khí ngọc bích hồi tụ Linh Lực dồi dào.',
    lore: 'Khúc nhạc cung đình từng được tấu lên bên hồ sen trước buổi chầu sớm để gột rửa bụi trần. Giữa cõi dương gian ngập tràn tà khí, một hồi thanh âm trong trẻo đủ sức đưa tâm thần trở lại an nhiên.',
  },
  thiet_bo_sam_phu: {
    id: 'thiet_bo_sam_phu',
    name: 'Thiết Bố Sam Đạo Phù',
    school: 'Đạo Gia Trấn Thế Phù',
    reqInt: 12,
    manaCost: 24,
    cooldown: 1.15,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#fbbf24',
    description:
      'Dán lá cổ phù luyện cốt giúp thân hình vững chãi như bàn thạch, củng cố thế phòng ngự bền bỉ, giảm mạnh hao tổn Nội Lực khi đỡ đòn và trụ vững trước những cú đánh dồn dập.',
    lore: 'Bí phù hộ thân được các võ sư và nhạc quan giữ miếu truyền lại từ thời thịnh trị. Khi linh khí thấm vào cân cốt, người cầm đao có thể đứng sừng sững giữa cơn sóng dữ chẳng mảy may lay chuyển.',
  },
  hoa_vu_ho_than_chu: {
    id: 'hoa_vu_ho_than_chu',
    name: 'Hỏa Vũ Hộ Thân Chú',
    school: 'Đạo Gia Hộ Hỏa Pháp',
    reqInt: 13,
    manaCost: 24,
    cooldown: 1.4,
    baseDamage: 18,
    postureDamage: 12,
    accent: '#fb923c',
    description:
      'Triệu hồi vòng tia lửa dương hỏa xoay quanh thân thể, tự khắc thiêu đốt kẻ thù áp sát trong chớp mắt và xua tan hơi lạnh xâm nhập gân cốt.',
    lore: 'Đạo chú cổ truyền của những đạo sĩ canh giữ sơn lâm mỗi mùa sương muối và yêu khí tràn về. Chùm hoa lửa quấn quanh vạt áo tựa đàn đom đóm đỏ rực, vừa sưởi ấm khí huyết vừa biến kẻ manh động tới gần thành đuốc sống.',
  },
  liet_hoa_bao_phu: {
    id: 'liet_hoa_bao_phu',
    name: 'Liệt Hỏa Bạo Phù',
    school: 'Đạo Gia Bạo Hỏa Phù',
    reqInt: 19,
    manaCost: 30,
    cooldown: 1.05,
    baseDamage: 54,
    postureDamage: 68,
    accent: '#f97316',
    description:
      'Phóng lá bùa hỏa lôi nén chặt về phía trước, nổ tung thành vòng lửa dữ dội xé toạc khiên gỗ, đánh sập thế thủ và trừng phạt nặng nề kẻ địch đang lảo đảo.',
    lore: 'Bí phù khắc bằng son chu sa trộn tinh dầu hắc hỏa trong hốc tế cổ thụ, vốn dùng để phá tan chướng ngại rừng thiêng và trấn áp mộc tinh thành tinh giữa biển tro tàn.',
  },
  thanh_tam_tinh_hoa_chu: {
    id: 'thanh_tam_tinh_hoa_chu',
    name: 'Thanh Tâm Tĩnh Hỏa Chú',
    school: 'Đạo Gia Tĩnh Hỏa Pháp',
    reqInt: 11,
    manaCost: 18,
    cooldown: 1.2,
    baseDamage: 0,
    postureDamage: 0,
    accent: '#38bdf8',
    description:
      'Tụng niệm đạo chú thanh tâm do Nữ Đạo Sĩ Bảo Quyên truyền thụ, tức thì dập tắt hoàn toàn cơn bỏng rát Thiêu Đốt quanh thân và kết thành lớp linh khí mát dịu hộ thể trước hơi nóng cùng biển lửa trong chốc lát.',
    lore: 'Tâm pháp trấn hỏa tương truyền của sơn môn nơi sườn núi Ba Vì, hòa khí sương sớm cùng tinh chất đan sa để bình ổn huyết mạch. Giữa rừng thiêng rực cháy tro tàn, một hồi chú ngữ đủ hóa giải sức nóng nung người.',
  },
};

export const SPELL_ORDER: SpellId[] = [
  'bua_hoa_nguc',
  'kim_cang_phu',
  'than_hanh_phu',
  'tran_ta_chu',
  'thach_cam_chan_hon',
  'thanh_tam_tinh_thuy',
  'thiet_bo_sam_phu',
  'hoa_vu_ho_than_chu',
  'liet_hoa_bao_phu',
  'thanh_tam_tinh_hoa_chu',
  'bua_vong_tinh',
  'hoa_nguc_xung_kich',
  'thien_loi_giang_the',
  'thuy_long_cuong_no',
];

export const BOSS_ASH_DEFINITIONS: Record<BossAshId, BossAshDefinition> = {
  tan_tro_manh_ba: {
    id: 'tan_tro_manh_ba',
    name: 'Tàn Tro Mạnh Bà',
    bossName: 'Mạnh Bà (Biến Dị)',
    flameLabel: 'Hỏa Diễm Lục Bích',
    flameColor: '#4ade80',
    flameCore: '#bbf7d0',
    soulValue: 400,
    description: 'Nắm tro linh hồn cháy âm ỉ ánh lửa xanh ma mị, có thể bóp nát hấp thụ hồn phách hoặc mang tới Lão Tượng Thần nơi Đền Tản Viên để đúc thần binh và bí thuật.',
    lore: 'Phần chấp niệm cuối cùng còn sót lại sau khi người coi vạc Canh Vong Tình gục ngã bên đầu cầu Nại Hà. Ngọn lửa xanh lục lạnh lẽo không thiêu cháy da thịt, chỉ khẽ thì thầm những ký ức bị vùi lấp giữa màn sương.',
  },
  tan_tro_huyet_ma: {
    id: 'tan_tro_huyet_ma',
    name: 'Tàn Tro Huyết Mã',
    bossName: 'Huyết Mã (Quỷ Hút Máu)',
    flameLabel: 'Huyết Hỏa Đỏ Rực',
    flameColor: '#ef4444',
    flameCore: '#fecaca',
    soulValue: 400,
    description: 'Đốm tàn tro bùng cháy huyết hỏa đỏ thẫm, có thể bóp nát lấy hồn phách hoặc đúc luyện thành Huyết Nha Đao và Hỏa Ngục Xung Kích tại Đền Tản Viên.',
    lore: 'Kết tụ từ trái tim rực cháy của con chiến mã từng một thời trung thành trước khi sa xuống Huyết Hỏa Địa Ngục. Dẫu thân xác đã hóa thành tro bụi, hơi nóng hừng hực bên trong vẫn chực chờ bùng lên lần nữa.',
  },
  tan_tro_nguu_ma: {
    id: 'tan_tro_nguu_ma',
    name: 'Tàn Tro Song Hộ Pháp Ngưu – Mã',
    bossName: 'Ngưu Đầu – Mã Diện (Hắc Hóa)',
    flameLabel: 'U Minh Tử Hỏa',
    flameColor: '#a855f7',
    flameCore: '#e9d5ff',
    soulValue: 1000,
    description: 'Khối tàn tro uy nghiêm cuộn xoáy hắc tử lôi hỏa, mang tới bễ rèn Lão Tượng Thần sẽ hóa thành Song Phủ Lôi Ngục hoặc Thiên Lôi Giáng Thế.',
    lore: 'Hai luồng oán khí mạnh mẽ nhất Hồi đầu giao hòa thành một khối tro đen lấp lánh ánh tím u minh. Chỉ bễ rèn thần bí nơi Đền Tản Viên mới đủ sức khuất phục luồng thiên lôi đang gầm thét bên trong.',
  },
  tan_tro_thuy_tinh: {
    id: 'tan_tro_thuy_tinh',
    name: 'Tàn Tro Thủy Tinh',
    bossName: 'Thủy Tinh – Long Vương Sa Đọa',
    flameLabel: 'Hàn Triều Bích Hỏa',
    flameColor: '#22d3ee',
    flameCore: '#cffafe',
    soulValue: 1200,
    description:
      'Khối tàn tro ẩm lạnh cuộn sóng ngọc bích giữa màn hắc khí, kết tinh từ chấp niệm ngàn năm của vị Long Vương vùng cửa biển. Có thể bóp nát hấp thụ hồn phách hoặc dâng tới bễ rèn Lão Tượng Thần nơi Đền Tản Viên để đúc thành Thần Kích Trấn Thủy hay bí thuật Thủy Long Cuồng Nộ.',
    lore: 'Thủy Tinh không hóa điên như lời đồn chốn nhân gian — y đã tỉnh táo chọn lấy hắc ám từ thuở xa xưa để cười nhạo thiên mệnh. Dẫu thân thần đã tan vào dòng Hắc Thủy, nắm tro xanh lạnh buốt này vẫn ngân vang tiếng triều cường bất khuất.',
  },
  tan_tro_moc_vuong: {
    id: 'tan_tro_moc_vuong',
    name: 'Tàn Tro Mộc Vương',
    bossName: 'Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc',
    flameLabel: 'Huyết Nhựa Cổ Mộc',
    flameColor: '#f43f5e',
    flameCore: '#fda4af',
    soulValue: 1500,
    description:
      'Nắm tro cổ thụ đỏ thẫm quyện ánh nhựa tím thẫm, thoảng mùi trầm hương cháy dở. Có thể bóp nát thu nạp Hồn Phách hoặc giữ lại chờ ngày luyện hóa thần binh nơi các miền đất sau.',
    lore: 'Tinh túy cuối cùng của gốc đa thần ngàn năm trên sườn núi Tản Viên sau khi hóa thành tro tàn. Trong lòng nắm tro vẫn vang vọng tiếng gió rít qua ngàn tán lá xưa và nỗi uất hận của đại ngàn bị thiêu rụi.',
  },
};

export const BOSS_ASH_ORDER: BossAshId[] = [
  'tan_tro_manh_ba',
  'tan_tro_huyet_ma',
  'tan_tro_nguu_ma',
  'tan_tro_thuy_tinh',
  'tan_tro_moc_vuong',
];

export const BOSS_ASH_TRANSMUTATIONS: Partial<Record<BossAshId, BossAshTransmutation>> = {
  tan_tro_manh_ba: {
    ashId: 'tan_tro_manh_ba',
    soulCost: 200,
    weaponId: 'muoi_dong_vong_tinh',
    spellId: 'bua_vong_tinh',
  },
  tan_tro_huyet_ma: {
    ashId: 'tan_tro_huyet_ma',
    soulCost: 220,
    weaponId: 'huyet_nha_dao',
    spellId: 'hoa_nguc_xung_kich',
  },
  tan_tro_nguu_ma: {
    ashId: 'tan_tro_nguu_ma',
    soulCost: 350,
    weaponId: 'song_phu_loi_nguc',
    spellId: 'thien_loi_giang_the',
  },
  tan_tro_thuy_tinh: {
    ashId: 'tan_tro_thuy_tinh',
    soulCost: 420,
    weaponId: 'than_kich_tran_thuy',
    spellId: 'thuy_long_cuong_no',
  },
};

export interface WeaponUpgradeTier {
  level: number;
  hpMult: number;
  postureMult: number;
  soulCost: number;
  materialId: UpgradeMaterialId | null;
  materialCost: number;
  thanThietCost: number;
  bladeNote: string;
}

export interface ArmorUpgradeTier {
  level: number;
  damageReduction: number;
  mudResistance: number;
  soulCost: number;
  materialId: UpgradeMaterialId | null;
  materialCost: number;
  thanThietCost: number;
  armorNote: string;
}

export const WEAPON_UPGRADE_TIERS: readonly WeaponUpgradeTier[] = [
  {
    level: 0,
    hpMult: 1.0,
    postureMult: 1.0,
    soulCost: 0,
    materialId: null,
    materialCost: 0,
    thanThietCost: 0,
    bladeNote: 'Ánh huyết mờ ảo trên sống thép đen',
  },
  {
    level: 1,
    hpMult: 1.15,
    postureMult: 1.12,
    soulCost: 100,
    materialId: 'than_thiet',
    materialCost: 1,
    thanThietCost: 1,
    bladeNote: 'Vân máu đỏ rực bừng sáng dọc sống đao',
  },
  {
    level: 2,
    hpMult: 1.3,
    postureMult: 1.24,
    soulCost: 180,
    materialId: 'than_thiet',
    materialCost: 1,
    thanThietCost: 1,
    bladeNote: 'Huyết quang thấm sâu khiến lưỡi thép ngân vang',
  },
  {
    level: 3,
    hpMult: 1.45,
    postureMult: 1.36,
    soulCost: 260,
    materialId: 'than_thiet',
    materialCost: 2,
    thanThietCost: 2,
    bladeNote: 'Mũi đao rực lửa oan hồn, chém tan xiềng sắt',
  },
  {
    level: 4,
    hpMult: 1.62,
    postureMult: 1.48,
    soulCost: 380,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 1,
    thanThietCost: 0,
    bladeNote: 'Tinh thiết lớn dung hòa cùng huyết mạch trường đao',
  },
  {
    level: 5,
    hpMult: 1.8,
    postureMult: 1.6,
    soulCost: 520,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 2,
    thanThietCost: 0,
    bladeNote: 'Sát khí cuộn trào như sóng dữ sông Vong Xuyên',
  },
  {
    level: 6,
    hpMult: 1.98,
    postureMult: 1.72,
    soulCost: 680,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 3,
    thanThietCost: 0,
    bladeNote: 'Vân đao đỏ thẫm rạch nát màn sương âm phủ',
  },
  {
    level: 7,
    hpMult: 2.18,
    postureMult: 1.85,
    soulCost: 860,
    materialId: 'manh_than_thiet_co',
    materialCost: 1,
    thanThietCost: 0,
    bladeNote: 'Cổ thiết đánh thức tiếng gầm của chiến thần phương Nam',
  },
  {
    level: 8,
    hpMult: 2.38,
    postureMult: 1.98,
    soulCost: 1080,
    materialId: 'manh_than_thiet_co',
    materialCost: 2,
    thanThietCost: 0,
    bladeNote: 'Huyết lôi quấn quanh lưỡi thép đen không dứt',
  },
  {
    level: 9,
    hpMult: 2.6,
    postureMult: 2.12,
    soulCost: 1350,
    materialId: 'manh_than_thiet_co',
    materialCost: 3,
    thanThietCost: 0,
    bladeNote: 'Thần binh gần chạm cực cảnh, khiến quỷ thần kinh sợ',
  },
  {
    level: 10,
    hpMult: 2.9,
    postureMult: 2.3,
    soulCost: 1800,
    materialId: 'than_thiet_nguyen_khoi',
    materialCost: 1,
    thanThietCost: 0,
    bladeNote: 'Huyết Linh Đao đạt tuyệt đỉnh thần khí, rực sáng giữa cõi u minh',
  },
];

export const ARMOR_UPGRADE_TIERS: readonly ArmorUpgradeTier[] = [
  {
    level: 0,
    damageReduction: 0,
    mudResistance: 0,
    soulCost: 0,
    materialId: null,
    materialCost: 0,
    thanThietCost: 0,
    armorNote: 'Chiến bào sờn vết kiếm, còn mang phong trần năm tháng',
  },
  {
    level: 1,
    damageReduction: 0.05,
    mudResistance: 0.08,
    soulCost: 90,
    materialId: 'than_thiet',
    materialCost: 1,
    thanThietCost: 1,
    armorNote: 'Gia cố vảy sắt Lam Sơn, cản gió hàn Vong Xuyên',
  },
  {
    level: 2,
    damageReduction: 0.1,
    mudResistance: 0.15,
    soulCost: 160,
    materialId: 'than_thiet',
    materialCost: 1,
    thanThietCost: 1,
    armorNote: 'Khâu thêm chỉ đồng cổ, bền bỉ trước đao thương',
  },
  {
    level: 3,
    damageReduction: 0.14,
    mudResistance: 0.22,
    soulCost: 240,
    materialId: 'than_thiet',
    materialCost: 2,
    thanThietCost: 2,
    armorNote: 'Khắc ấn trừ tà cổ bằng Thần Thiết, giữ vững tâm thần',
  },
  {
    level: 4,
    damageReduction: 0.19,
    mudResistance: 0.28,
    soulCost: 340,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 1,
    thanThietCost: 0,
    armorNote: 'Đúc thêm phiến thiết lớn nơi vai giáp, trầm nặng vững vàng',
  },
  {
    level: 5,
    damageReduction: 0.23,
    mudResistance: 0.34,
    soulCost: 460,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 2,
    thanThietCost: 0,
    armorNote: 'Lớp hộ tâm rực ánh đồng thiêng giữa lửa địa ngục',
  },
  {
    level: 6,
    damageReduction: 0.27,
    mudResistance: 0.4,
    soulCost: 600,
    materialId: 'khoi_than_thiet_lon',
    materialCost: 3,
    thanThietCost: 0,
    armorNote: 'Bất động trước mưa tên và hơi lạnh đáy sông Quên',
  },
  {
    level: 7,
    damageReduction: 0.31,
    mudResistance: 0.46,
    soulCost: 780,
    materialId: 'manh_than_thiet_co',
    materialCost: 1,
    thanThietCost: 0,
    armorNote: 'Cổ thiết bao bọc tà áo, đẩy lùi oán khí trăm năm',
  },
  {
    level: 8,
    damageReduction: 0.35,
    mudResistance: 0.52,
    soulCost: 980,
    materialId: 'manh_than_thiet_co',
    materialCost: 2,
    thanThietCost: 0,
    armorNote: 'Chiến bào ánh lên sắc thép huyền bí của cổ tướng',
  },
  {
    level: 9,
    damageReduction: 0.39,
    mudResistance: 0.58,
    soulCost: 1240,
    materialId: 'manh_than_thiet_co',
    materialCost: 3,
    thanThietCost: 0,
    armorNote: 'Kiên cố tựa tường thành phương Nam khó bề lay chuyển',
  },
  {
    level: 10,
    damageReduction: 0.44,
    mudResistance: 0.65,
    soulCost: 1650,
    materialId: 'than_thiet_nguyen_khoi',
    materialCost: 1,
    thanThietCost: 0,
    armorNote: 'Thánh giáp cực cảnh bất hoại trước thiên lôi và âm hỏa',
  },
];
