import { MapId, WorldNpcId, WorldState } from '../types';
import {
  ACT2_BAO_QUYEN_X,
  ACT2_BLACKSMITH_X,
  ACT2_MINH_DUC_X,
  ACT2_MUSICIAN_X,
  ACT2_TAOIST_X,
  ACT2_Z2_FERRYMAN_X,
  ACT2_Z4_BAO_QUYEN_X,
} from './act2WorldData';

export const Z4_SHRINE_KEEPER_LINES_INTRO = [
  '“Khụ... khụ... Ngươi đừng lại gần đống tro kia... Mạch linh khí của Tản Viên Sơn Thánh vốn trấn giữ cả dãy rừng già này, thế mà đêm nọ Hắc Hỏa từ trời giáng xuống, chỉ trong một canh giờ đã thiêu rụi trăm dặm cổ mộc...”',
  '“Lão giữ miếu mấy mươi năm, lúc miếu sụp vẫn cố ôm chiếc Ngọc Bội Trấn Sơn mà chạy... Nào ngờ lũ Yêu Cây Gai Độc dưới hang rễ cây bên dưới kéo sập nền đá, cướp mất bảo vật lôi xuống lòng đất...”',
  '“Nếu kiếm khách còn chút khí lực... xin hãy xuống Hang Rễ Cây ngay phía dưới, tìm lại chiếc Ngọc Bội Trấn Sơn nơi góc hang phía Đông. Lão tàn hơi rồi, chẳng mang theo được nữa... xin gửi lại cho người hữu duyên...”',
];

export const Z4_SHRINE_KEEPER_LINES_ACTIVE = [
  '“Ngọc Bội Trấn Sơn bị Yêu Cây kéo xuống tầng Hang Rễ Cây ngay bên dưới... hãy cẩn trọng những bẫy rễ âm dưới lòng đất, chỉ có lướt nhanh hoặc tung móc câu mới thoát khỏi chúng.”',
];

export const Z4_SHRINE_KEEPER_LINES_REWARD = [
  '“Ồ... ánh ngọc vẫn còn nguyên vẹn... Đa tạ kiếm khách đã chẳng quản hiểm nguy thu hồi bảo vật Sơn Thánh ban cho ngôi miếu nhỏ này...”',
  '“Hãy giữ lấy tấm Hộ Mệnh Trấn Sơn kết từ chiếc ngọc ấy... Nó sẽ che chở thân thể ngươi trước ngọn lửa hung tàn của rừng thiêng, đồng thời dồn sức nặng ngàn cân vào từng nhát trọng kích...”',
];

export const Z4_SHRINE_KEEPER_LINES_DONE = [
  '“Hộ Mệnh Trấn Sơn đã nhận chủ mới... Nguyện linh khí Tản Viên Sơn Thánh phù hộ ngươi vượt qua lửa dữ, dẹp yên đại họa chốn rừng thiêng này...”',
];

export const Z4_BAO_QUYEN_LINES_INTRO = [
  '“Khoan đã, hỡi kiếm khách... May thay nơi biển tro này vẫn còn người sống bước qua. Bần đạo là Bảo Quyên, cùng sư huynh Khắc Minh phụng mệnh từ sơn môn xuống đây trấn áp hỏa khí đang trào lên dưới lòng núi.”',
  '“Đêm lửa rừng bùng phát, sư huynh mang theo Bình Đan Sa Trấn Hỏa một mình men xuống Hang Rễ Cây phía Đông để tìm cánh cửa dẫn vào Mộ Cổ Tướng Quân. Huynh ấy dặn ta chờ trên mái miếu này, thế mà đã mấy ngày chẳng thấy hồi âm...”',
  '“Nghe đồn bức tường đá nứt nơi góc Tây của Hang Rễ Cây tầng hạ phía sau Lư Hương Thung Lũng Tro che giấu bậc đá dẫn vào cổ mộ, chỉ có lửa dữ hay chum dầu hắc hỏa mới phá mở nổi. Xin ngươi hãy tìm giúp tung tích sư huynh cùng Bình Đan Sa Trấn Hỏa...”',
];

export const Z4_BAO_QUYEN_LINES_ACTIVE = [
  '“Bức tường đá cổ nứt rạn nằm ở tầng Hang Rễ Cây dưới lòng đất phía Đông Lư Hương Thung Lũng Tro... Xin kiếm khách dùng hỏa khí phá tường, tìm giúp sư huynh Khắc Minh cùng Bình Đan Sa Trấn Hỏa.”',
];

export const Z4_BAO_QUYEN_LINES_REWARD = [
  '“Bình Đan Sa Trấn Hỏa... cùng bức huyết thư tự tay sư huynh viết... Quả nhiên huynh ấy đã kiệt lực trước cửa lăng mộ của tên Hắc Giáp Cấm Vệ kia rồi...”',
  '“Đa tạ kiếm khách đã chẳng quản hiểm nguy mang di vật và lời trăn trối của sư huynh trở về. Bần đạo xin trao lại đạo pháp trấn sơn của môn phái — Thanh Tâm Tĩnh Hỏa Chú — để ngươi chế ngự hỏa độc giữa rừng cháy.”',
  '“Nơi này chẳng còn gì để quyến luyến nữa. Ta sẽ mang tro cốt tâm niệm của sư huynh về ẩn cư bên Thánh Địa Đền Tản Viên, ngày đêm luyện đan chép phù chờ tiếp sức cho bước chân ngươi.”',
];

export const Z4_BAO_QUYEN_TAN_VIEN_LINES = [
  '“Kiếm khách đã về thăm Đền Tản Viên đó sao? Nhờ hương khói linh sơn cùng Bình Đan Sa của sư huynh Khắc Minh, bần đạo đã lập xong lò luyện đan nhỏ ngay bên hiên đền.”',
  '“Mỗi khi chuẩn bị dấn thân vào biển lửa phía Đông, cứ ghé lại đây — bần đạo sẽ niệm chú thanh tâm ban cho ngươi một tầng linh khí Tĩnh Hỏa hộ thân trước khi lên đường.”',
];

export const Z4_KHAC_MINH_CORPSE_LINES = [
  '“Bên vách đá ong ám khói là di thể một vị đạo sĩ áo chàm đã hóa tro lạnh, đôi tay vẫn ôm chặt chiếc Bình Đan Sa Trấn Hỏa còn tỏa hơi mát dịu.”',
  '“Trong tay áo rơi ra một bức Thư Tuyệt Mệnh viết vội bằng son chu sa: ‘Sư muội Bảo Quyên chớ bước vào lăng mộ... Hắc Giáp Cấm Vệ Lý Thiết Y vẫn canh giữ quan tài tướng quân giữa biển lửa. Hãy mang bình đan sa về Đền Tản Viên, đừng ngoảnh đầu lại...’”',
];

export const Z4_BELL_SALUTE_DIALOGUE = {
  speaker: 'OAN HỒN CHIẾN TƯỚNG ĐẠI VIỆT',
  lines: [
    '“Ba hồi chuông đồng cổ đã thức tỉnh trọn vẹn đội cấm quân tử trận chốn rừng thiêng... Kiếm thế của ngươi quang minh lẫm liệt, đủ sức gánh vác khí phách sơn hà.”',
    '“Tàn hồn chúng ta xin cúi đầu tạ lễ và gửi lại chiếc Nhẫn Chiến Hồn Tản Viên này. Mong nó dẫn lối hồn phách tụ về và tiếp thêm sinh lực sau mỗi trận tử chiến của ngươi...”',
  ],
};

export const NAM_THIEN_STATUE_POEM = [
  'Cửu thiên huyền lôi giáng, bất động tức hóa trần.',
  'Đằng vân thân nạp điện, vị lạc trảm nghịch lân.',
  'Lôi quang tùy kiếm chuyển, nhất kích phá tà thần.',
  'Nhược xúc hoàng tuyền thổ, hồn tán nhập u minh.',
] as const;

export const BLACKSMITH_EMBER_UNKNOWN_REPLY =
  '“Lão phu bị giam cầm nơi lò rèn cổ tự này đã qua bao mùa trăng khuyết, chuyện thế sự ngoài kia hay tung tích những ngọn than thần bí ấy nằm ở phương trời nào, lão thực tình không hay biết... Chỉ nghe cổ thư chép rằng kẻ hữu duyên đi đến tận cùng cõi loạn tất có ngày chạm mặt lửa thiêng.”';

export const BLACKSMITH_DIALOGUE_ENTRIES: Array<{ title: string; text: string }> = [
  {
    title: 'Tráp Đồng Cổ & Nhẫn Hộ Tâm',
    text: '“Ngươi vượt qua được Nam Thiên Môn để đặt chân tới Tản Viên, quả không phải hạng tầm thường. Hãy nhận lấy chiếc Tráp Đồng Cổ cùng chiếc Nhẫn Hộ Tâm này — từ nay ngươi có thể đeo cùng lúc hai món Nhẫn hoặc Bùa Hộ Mệnh trong Túi Đồ [Tab] để gia cố khí huyết và phá giải tà chướng.”',
  },
  {
    title: 'Lời Đồn Về Ngọn Than Cổ & Rèn Linh Hồn Trùm',
    text: '“Muốn truyền nguyên tố vào lưỡi thép hay đúc Tàn Tro Linh Hồn Trùm thành thần binh, lửa than phàm tục nơi lò này chẳng thể nào nung chảy nổi. Cổ pháp nhắc tới hai thứ kỳ hỏa đã thất lạc giữa loạn thế là Than Nguyên Tố và Than Hồng Ngàn Năm. Ngươi hãy giữ kỹ Tàn Tro Trùm bên mình, chớ vội bóp nát uổng công.”',
  },
  {
    title: 'Đạo Dùng Viễn Chiến: Súng Hỏa Mai & Hỏa Khí Nặng',
    text: '“Trước khi chọn mua cung nỏ hay hỏa khí, hãy nhớ lấy điều cốt tử: khẩu Súng Hỏa Mai khởi đầu tuy lực bắn khiêm nhường nhưng lại ẩn chứa tuyệt kỹ Phản Đòn chớp nhoáng ngay khoảnh khắc địch vung đòn. Trái lại, các loại Trường Cung, Súng Nòng Dài hay Song Nòng uy lực kinh người song không thể dùng để phá chiêu.”',
  },
  {
    title: 'Săn Thảo Dược & Sinh Cơ Của Núi Rừng',
    text: '“Đừng chỉ trông chờ vào mấy bụi cỏ mọc ven lối mòn! Mỗi lần ngươi dừng chân nghỉ bên Lư Hương, linh thảo ngoài hoang dã chỉ lác đác hồi sinh một phần nhỏ. Muốn gom đủ dược liệu luyện đan, hãy chăm giao chiến cùng yêu ma từng miền — chúng thường mang theo thảo dược bản địa trên thân.”',
  },
  {
    title: 'Khinh Công Mái Đình, Cọc Gỗ & Đèn Hồn [F]',
    text: '“Cánh Đồng Trầm Thủy phía Nam ngập tràn Hắc Thủy ăn mòn xương tủy. Đừng dại lội bộ suốt quãng đường dài — hãy tận dụng các mái đình cổ, cọc gỗ nhô lên và tung Móc Câu [F] vào Đèn Hồn trên cao để vừa giữ khô chân vừa tìm thấy rương báu và lối tắt bí mật!”',
  },
];

export interface NpcWorldPresenceRule {
  npcId: WorldNpcId;
  resolve: (worldState?: WorldState) => { mapId: MapId; x: number; available: boolean };
}

export const NPC_WORLD_PRESENCE: Record<WorldNpcId, NpcWorldPresenceRule> = {
  lao_tuong_than: {
    npcId: 'lao_tuong_than',
    resolve: () => ({ mapId: 'act2_tan_vien', x: ACT2_BLACKSMITH_X, available: true }),
  },
  dao_si_thu_den: {
    npcId: 'dao_si_thu_den',
    resolve: () => ({ mapId: 'act2_tan_vien', x: ACT2_TAOIST_X, available: true }),
  },
  lao_lai_do_mu: {
    npcId: 'lao_lai_do_mu',
    resolve: () => ({ mapId: 'act2_tram_thuy', x: ACT2_Z2_FERRYMAN_X, available: true }),
  },
  mac_thanh_am: {
    npcId: 'mac_thanh_am',
    resolve: (worldState) => {
      const freed = Boolean(
        worldState?.defeatedBosses.includes('mac_thanh_am') ||
          worldState?.rescuedNpcs.includes('mac_thanh_am') ||
          worldState?.storyFlags?.mac_thanh_am_at_tan_vien,
      );
      return { mapId: 'act2_tan_vien', x: ACT2_MUSICIAN_X, available: freed };
    },
  },
  bao_quyen: {
    npcId: 'bao_quyen',
    resolve: (worldState) => {
      const moved = Boolean(
        worldState?.rescuedNpcs.includes('bao_quyen') ||
          worldState?.storyFlags?.bao_quyen_at_tan_vien,
      );
      return moved
        ? { mapId: 'act2_tan_vien', x: ACT2_BAO_QUYEN_X, available: true }
        : { mapId: 'act2_rung_thieng', x: ACT2_Z4_BAO_QUYEN_X, available: true };
    },
  },
  minh_duc: {
    npcId: 'minh_duc',
    resolve: () => ({ mapId: 'act2_tan_vien', x: ACT2_MINH_DUC_X, available: true }),
  },
};

export function getDynamicBlacksmithGreeting(worldState?: WorldState): string {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('moc_vuong')) {
    return '“Cổ thụ thành tinh nơi Rừng Thiêng Cháy Rụi đã ngã xuống rồi sao? Đường lên Cổ Điện Thượng Nguồn đã mở, hãy ghé kho giáp xem bộ chiến giáp Cổ Mộc ta vừa khắc họa.”';
  }
  if (bosses.includes('ly_thiet_y')) {
    return '“Hơi lửa trong hầm mộ cổ tướng quân vẫn còn vương trên mũi thương của ngươi đấy! Ta đã mô phỏng xong bộ Giáp Cấm Vệ Thiết Hỏa của Lý Thiết Y đặt sẵn trong kho giáp rồi.”';
  }
  if (bosses.includes('chu_xich_viem')) {
    return '“Mùi khói than trên lưỡi đao ngươi chứng tỏ Hỏa Quỷ Tướng Quân nơi Miếu Đổ đã được an nghỉ. Bộ giáp đồng Xích Viêm đã sẵn sàng nơi bễ lò.”';
  }
  if (bosses.includes('thuy_tinh') && bosses.includes('mac_thanh_am')) {
    return '“Thủy Cung đã lắng sóng, tiếng Thạch Cầm cũng vang lên ngay trước sân đền. Khí độ của ngươi giờ đã đủ sánh ngang bậc tướng lĩnh cổ xưa.”';
  }
  if (bosses.includes('thuy_tinh')) {
    return '“Ngươi thực sự đã chém gục Thủy Tinh dưới đáy Bạch Đằng! Lò rèn này đang nóng rực chờ đúc chiến giáp Long Vương và đón bước chân ngươi sang miền Rừng Thiêng Cháy Rụi.”';
  }
  if (bosses.includes('mac_thanh_am')) {
    return '“Lão nhạc sư Mạc Thanh Âm vừa dọn đàn đá về đối diện lò rèn ta đấy. Đã lâu lắm rồi sân Đền Tản Viên mới lại có tiếng ngọc ngân hòa cùng nhịp búa.”';
  }
  if (bosses.includes('tran_hac_thuy')) {
    return '“Nghe nói Đô Đốc Trần Hắc Thủy nơi Đập Tràn Cổ đã được ngươi hóa giải chấp niệm. Mực nước đen phía Nam đang dâng cao, hãy rèn chắc binh giáp trước khi xuống Bạch Đằng.”';
  }
  if (bosses.includes('nguu_ma')) {
    return '“Kẻ vượt qua Song Hộ Pháp nơi Nam Thiên Môn quả có gân cốt phi phàm. Thần thiết chạm búa rèn mới tỉnh giấc, chiến công diệt trùm sẽ khai mở thêm giáp trụ truyền thuyết nơi lò này.”';
  }
  return '“Thần thiết chạm búa rèn mới tỉnh giấc, tàn tro yêu ma vào lò lửa mới hóa thần binh.”';
}

export function getDynamicBlacksmithDialogues(
  worldState?: WorldState,
): Array<{ title: string; text: string }> {
  const entries: Array<{ title: string; text: string }> = [...BLACKSMITH_DIALOGUE_ENTRIES];
  const bosses = worldState?.defeatedBosses ?? [];
  const embers = worldState?.deliveredEmbers ?? [];

  if (bosses.includes('manh_ba')) {
    entries.push({
      title: 'Dư Âm Bờ Vong Xuyên — Mạnh Bà',
      text: '“Mùi sương lục trên vai áo ngươi chứng tỏ vạc canh Vong Tình dưới cõi âm đã tan vỡ. Ta đã dựa theo dáng áo choàng của Mạnh Bà mà khâu sẵn mẫu y phục mới trong kho giáp, nếu cần cứ việc đổi lấy.”',
    });
  }
  if (bosses.includes('huyet_ma')) {
    entries.push({
      title: 'Ngọn Lửa Đáy Sông — Huyết Mã',
      text: '“Ngươi hạ được cả con chiến mã bốc lửa dưới đáy Sông Lửa Âm Ti ư? Tốt lắm! Khí hỏa nóng rực bám theo chiến tích ấy giúp ta rèn được bộ Huyết Ma Liệt Diễm Chiến Giáp ngay tại bếp lò này.”',
    });
  }
  if (bosses.includes('nguu_ma')) {
    entries.push({
      title: 'Uy Danh Trấn Môn — Song Hộ Pháp Hồi I',
      text: '“Phá vỡ vòng vây của Ngưu Đầu và Mã Diện dưới chân Nam Thiên Môn không phải chuyện nhỏ. Bộ Trọng Giáp Song Hộ Pháp ta cất giữ bấy lâu nay cuối cùng cũng tìm được chủ nhân xứng đáng.”',
    });
  }
  if (bosses.includes('tran_hac_thuy')) {
    entries.push({
      title: 'Kiếm Sĩ Đập Tràn — Đô Đốc Trần Hắc Thủy',
      text: '“Trần Hắc Thủy ngày xưa từng ghé lò ta tu sửa trường đao trước khi ra trấn thủ cửa sông. Nay y đã yên nghỉ dưới tay ngươi, ta đã phục chế lại chiến bào thủy quân của vị đô đốc ấy để lưu truyền khí tiết.”',
    });
  }
  if (bosses.includes('thuy_tinh')) {
    entries.push({
      title: 'Thủy Cung Lặng Sóng & Đường Lên Rừng Cháy',
      text: '“Chém gục Thủy Tinh khiến cả vùng đầm lầy Bạch Đằng rung chuyển! Lối sang Rừng Thiêng Cháy Rụi ở phía Đông đã mở phong ấn, nơi Sơn Tinh đang gồng mình giữa biển tro. Hãy ghé kho giáp xem bộ Long Lân Trọng Giáp ta vừa hoàn thiện.”',
    });
  }
  if (bosses.includes('mac_thanh_am')) {
    entries.push({
      title: 'Người Bạn Già Trở Về Đền Tản Viên',
      text: '“Nhạc sư Mạc Thanh Âm đã rời khỏi hang đá đáy đầm, ngồi bên bộ Đàn Đá Cổ phía tây Lư Hương Đền Tản Viên rồi. Thi thoảng tiếng búa ta đập nghe cũng thuận tai hơn hẳn khi có cổ nhạc của lão hòa nhịp!”',
    });
  }
  if (bosses.includes('chu_xich_viem')) {
    entries.push({
      title: 'Tướng Tiên Phong Giữa Miếu Đổ — Chu Xích Viêm',
      text: '“Chu Xích Viêm từng dẫn quân giữ rừng thiêng trước khi tai hỏa giáng xuống. Ngươi giải thoát cho vị tướng ấy khỏi cơn lửa cuồng nộ, ta đã đúc lại Giáp Xích Viêm Tướng Quân đặt sẵn trong kho giáp.”',
    });
  }
  if (bosses.includes('ly_thiet_y')) {
    entries.push({
      title: 'Cấm Vệ Giữ Mộ Cổ — Lý Thiết Y',
      text: '“Ngươi phá mở được bức tường đá nứt xuống tận Hầm Tro Ngàn Năm mà hạ gục cả Hắc Giáp Cấm Vệ Lý Thiết Y ư? Cây Trường Thương Xích Long cùng bộ Giáp Cấm Vệ Thiết Hỏa trong lò ta quả xứng với bậc hảo hán.”',
    });
  }
  if (bosses.includes('moc_vuong')) {
    entries.push({
      title: 'Cổ Thụ Hóa Tro & Cổ Điện Thượng Nguồn',
      text: '“Thần Mộc ngàn năm hóa yêu cuối cùng cũng ngã gục dưới mũi đao ngươi! Hãy giữ kỹ nắm Tàn Tro Mộc Vương bên mình, chờ ngày gặp lửa cổ chân chính mới luyện được kỳ binh. Trước mắt, bộ Giáp Thần Mộc Cổ Thụ đã mở trong kho rèn rồi.”',
    });
  }
  if (embers.length > 0) {
    entries.push({
      title: 'Lửa Lò Chuyển Sắc Nhờ Than Cổ',
      text: '“Ngọn lửa trong bếp lò này đang cháy rực hơn bao giờ hết nhờ khối Than Cổ ngươi mang về. Cứ tiếp tục thu thập những mồi lửa thất lạc ở các miền đất phía trước, cổ pháp tôi luyện của tổ tiên ta sẽ ngày càng trọn vẹn.”',
    });
  }
  return entries;
}

export function getDynamicMusicianGreeting(worldState?: WorldState): string {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('moc_vuong')) {
    return '“Tiếng rên xiết của đại thụ cháy rụi phía Đông đã im bặt, chỉ còn tiếng gió đỉnh Tản Viên thổi qua bậc đá lên Cổ Điện Thượng Nguồn. Ngồi lại nghe lão gõ một khúc an hồn đã.”';
  }
  if (bosses.includes('thuy_tinh')) {
    return '“Sóng dữ Bạch Đằng đã lặng, gió từ đỉnh Tản Viên lại mang theo mùi tro cháy phía Đông. Ngồi lại đây nghe một khúc đàn đá cổ trước khi ngươi tiếp bước lên đường.”';
  }
  return '“Chấp niệm đã tan theo tiếng ngọc ngân. Lão phu đã dời đàn về Đền Tản Viên — kiếm khách muốn thưởng thức cổ khúc nào, hay lĩnh hội bí thuật đàn đá?”';
}

export function getDynamicMusicianDialogues(
  worldState?: WorldState,
): Array<{ title: string; text: string }> {
  const entries: Array<{ title: string; text: string }> = [...MUSICIAN_DIALOGUE_ENTRIES];
  const bosses = worldState?.defeatedBosses ?? [];

  if (bosses.includes('nguu_ma')) {
    entries.push({
      title: 'Khúc Nhạc Của Kẻ Phá Cổng Trời',
      text: '“Lão nghe trong bước chân ngươi còn vương tiếng sấm nơi Nam Thiên Môn. Kẻ đã bước qua hai vị hộ pháp cõi âm ắt mang trên vai vận mệnh lớn lao hơn cả một cuộc trả thù đơn lẻ.”',
    });
  }
  if (bosses.includes('tran_hac_thuy')) {
    entries.push({
      title: 'Tiếng Kiếm Của Vị Đô Đốc Cũ',
      text: '“Xưa kia Trần Hắc Thủy thường dừng thuyền nghe lão gõ đàn bên bến đò mỗi độ trăng lên. Ngươi giải thoát cho y bằng một trận đấu kiếm quang minh chính đại, hẳn linh hồn vị tướng ấy cũng được mỉm cười.”',
    });
  }
  if (bosses.includes('thuy_tinh')) {
    entries.push({
      title: 'Dư Chấn Sau Trận Chiến Thủy Cung',
      text: '“Khi Thủy Tinh gục ngã, mặt nước Hắc Thủy khắp vùng Trầm Thủy và Bạch Đằng bỗng trầm xuống một nhịp lạ kỳ. Phía sau cánh cổng Đông là Rừng Thiêng Cháy Rụi — tiếng trống chiến nơi đó đang dồn dập từng hồi, báo hiệu Hồi tiếp theo đầy giông bão.”',
    });
  }
  if (bosses.includes('moc_vuong')) {
    entries.push({
      title: 'Khúc Bi Ca Của Rừng Thiêng Cháy Rụi',
      text: '“Cổ thụ ngàn năm vốn là nơi chim muông nương náu, chỉ vì nhiễm Hắc Linh cùng lửa chiến mà hóa thành Mộc Vương cuồng bạo. Khi nó ngã xuống, lão nghe trong gió có tiếng lá khô thở phào nhẹ nhõm. Phía trên kia là Cổ Điện Thượng Nguồn rồi...”',
    });
  }
  entries.push({
    title: 'An Cư Nơi Thánh Địa Đền Tản Viên',
    text: '“Rời khỏi hang động lạnh lẽo dưới đáy đầm, được đặt lại bộ Thạch Cầm giữa sân Đền Tản Viên nghe tiếng búa rèn của Lão Tượng Thần vọng sang thật ấm lòng. Bất cứ khi nào mỏi mệt sau chặng đường dài, hãy ghé về đây nghe cổ nhạc.”',
  });
  return entries;
}

export function getDynamicFerrymanGreeting(worldState?: WorldState): string {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('mac_thanh_am')) {
    return '“Tiếng đàn đá dưới đáy bến đò bỗng tắt hẳn, thay vào đó gió núi Tản Viên lại vẳng về điệu cổ nhạc thanh tao. Ngươi đã giải thoát cho lão nhạc sư rồi phải không?”';
  }
  if (worldState?.storyFlags?.thach_cam_unsealed) {
    return '“Chà... làn nước đen bên Bến Đò Sương Mù đã tự rẽ đôi lộ bậc đá ngọc rồi! Đáy hang đó vọng lên tiếng gõ đá kỳ dị lắm, kiếm khách bước xuống nhớ cẩn trọng.”';
  }
  if (bosses.includes('thuy_tinh')) {
    return '“Mùi tanh của Hắc Thủy đã dịu bớt đôi phần... Hẳn là Long Vương dưới đáy Bạch Đằng đã gục ngã! Nghe nói tàn tro của y có thể khiến bia đá nơi Bến Đò Sương Mù cộng hưởng đấy.”';
  }
  if (bosses.includes('tran_hac_thuy')) {
    return '“Ngọn gió trên Đập Tràn Cổ đã bớt sát khí rồi. Ngươi hạ được Trần Hắc Thủy thì cửa cống xuống Đầm Lầy Bạch Đằng cũng chẳng còn xa nữa — nhớ tích thêm đan giải độc trước khi đi.”';
  }
  return '“Mắt lão đã mù vì sương đầm, nhưng mũi lão ngửi được mùi Hồn Phách lẫn vị độc dưới đáy sông...”';
}

export const MINH_DUC_INTRO_LINES: string[] = [
  '“Ái chà, gặp được người sống có khí cốt vững vàng giữa sân Đền Tản Viên thật đáng quý! Tại hạ là Minh Đức, nguyên là quan võ nhỏ ở xứ Hà Bắc.”',
  '“Từ ngày thiên địa nổi biến, sông núi ngả sắc Hắc Linh mà ngay cả thần linh cổ xưa cũng hóa cuồng loạn, tại hạ đành gác lại ấn tín chốn quê nhà, mang theo thanh trường kiếm này xuôi về Tản Viên dò tìm chân tướng.”',
  '“Trông bước chân cùng ánh mắt của huynh đài, hẳn cũng là người không chịu khuất phục trước tai họa chốn nhân gian. Huynh đài có bằng lòng cùng tại hạ kết nghĩa đồng hành, sát cánh khám phá sự thật chốn thế gian này không?”',
];

export const MINH_DUC_ACCEPT_LINES: string[] = [
  '“Haha, thống khoái lắm! Có huynh đài đồng tâm hiệp lực, chông gai phía trước nào đáng ngại gì!”',
  '“Từ nay trước cửa những chốn hung hiểm có đại yêu hay thần linh sa đọa trấn giữ, tại hạ sẽ khắc sẵn Ấn Triệu Hồi màu vàng trên thềm đá. Hễ huynh đài khai ấn, thanh kiếm xứ Hà Bắc này lập tức hiện thân sát cánh gạt đòn trảm yêu!”',
];

export const MINH_DUC_DECLINE_LINES: string[] = [
  '“Ồ, tại hạ hiểu rồi. Người mang kiếm độc hành vốn có đạo lý riêng, không muốn vướng bận ai bên cạnh — điều ấy rất đáng kính trọng.”',
  '“Tại hạ vẫn sẽ nán lại sân Đền Tản Viên nghe ngóng tin tức bốn phương. Nếu sau này huynh đài đổi ý muốn thêm một thanh kiếm kề vai, cứ tới đây gọi Minh Đức một tiếng là được!”',
];

export function getDynamicMinhDucAcceptedLines(worldState?: WorldState): string[] {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('moc_vuong')) {
    return [
      '“Cổ thụ cháy rụi nơi Rừng Thiêng đã được huynh đài hóa giải rồi! Gió từ Cổ Điện Thượng Nguồn đang thổi xuống mang theo hơi thở lạnh lẽo khác thường lắm.”',
      '“Tại hạ đang mài lại lưỡi trường kiếm chuẩn bị cho chặng đường sâu hơn phía trước. Hễ gặp đại địch nơi cửa ải mới, cứ khai ấn triệu hồi — Minh Đức tất có mặt ngay!”',
    ];
  }
  if (bosses.includes('thuy_tinh')) {
    return [
      '“Trận chiến dưới Thủy Cung thật kinh thiên động địa! Sau khi Thủy Tinh ngã xuống, cánh cổng sang Rừng Thiêng Cháy Rụi ở phương Đông đã hé mở.”',
      '“Nghe nói trong biển tro ấy có cổ thụ ngàn năm nhiễm Hắc Linh hóa thành yêu vương. Tại hạ đã khắc sẵn Ấn Triệu Hồi ngoài thềm tế đàn rồi, cần người đỡ đòn cứ gọi tại hạ!”',
    ];
  }
  if (bosses.includes('tran_hac_thuy')) {
    return [
      '“Huynh đài hạ được Đô Đốc Trần Hắc Thủy nơi Đập Tràn Cổ rồi ư? Quả nhiên nhãn lực của tại hạ không nhìn lầm người!”',
      '“Xuống tới Đầm Lầy Bạch Đằng trước cửa Thủy Cung Sa Đọa, tại hạ đã lưu sẵn Ấn Triệu Hồi bằng chân khí. Trước khi bước qua màn sương đối đầu Thủy Tinh, nhớ gọi Minh Đức cùng xông trận!”',
    ];
  }
  return [
    '“Minh Đức xin kính chào huynh đài! Lời thề kết nghĩa nơi sân đền này tại hạ luôn ghi tạc trong lòng.”',
    '“Mỗi khi huynh đài tiến tới trước đấu trường những đại địch như Thủy Cung hay Rừng Thiêng, hãy để ý Ấn Triệu Hồi màu vàng trên thềm đá — chỉ cần khai ấn, tại hạ lập tức tới kề vai tác chiến!”',
  ];
}

export function getDynamicBaoQuyenGreeting(worldState?: WorldState): string {
  const bosses = worldState?.defeatedBosses ?? [];
  if (bosses.includes('moc_vuong')) {
    return '“Tà khí nơi Rừng Thiêng Cháy Rụi đã tan, nhưng lò đan sa của tiểu đạo vẫn cảm nhận được luồng âm khí sâu hơn đang trỗi dậy từ Cổ Điện Thượng Nguồn...”';
  }
  if (bosses.includes('ly_thiet_y')) {
    return '“Hầm Tro Ngàn Năm đã yên ắng, di thư sư huynh Khắc Minh cũng đã an tọa bên án hương. Đạo hữu muốn tiểu đạo luyện đan dược hay đàm đạo chuyện xưa?”';
  }
  return '“Nhờ đạo hữu thu lại Bình Đan Sa cùng di thư sư huynh, tiểu đạo đã dựng lại lò luyện đan ngay sân Đền Tản Viên để báo đáp ân tình.”';
}

export function getDynamicBaoQuyenDialogues(worldState?: WorldState): string[] {
  const bosses = worldState?.defeatedBosses ?? [];
  const lines: string[] = [
    '“Xưa kia tiểu đạo cùng sư huynh Khắc Minh rời đạo quán phương Bắc xuôi về núi Tản Viên, chỉ mong truy tìm nguồn gốc luồng Hắc Linh đang ăn mòn linh mạch sông núi.”',
    '“Nào ngờ khi đặt chân tới Rừng Thiêng Cháy Rụi, ngọn lửa đen đã thiêu trụi cả cổ tự lẫn hàng cây thiêng. Sư huynh vì che chở dân làng thoát khỏi biển tro mà dấn thân xuống Hầm Tro Ngàn Năm, để lại Bình Đan Sa cùng phong thư tuyệt mệnh.”',
    '“Khi mở Bình Đan Sa ra xem kỹ, tiểu đạo mới hay bên trong không chỉ có chu sa trấn hỏa, mà còn giấu mật phương luyện Thanh Tâm Đan và Hộ Mạch Đan mà sư huynh dày công nghiên cứu để khắc chế chướng độc Hắc Linh.”',
  ];
  if (bosses.includes('moc_vuong')) {
    lines.push(
      '“Cổ thụ thành tinh đã đổ xuống, song qua tro tàn sư huynh gửi gắm, tiểu đạo biết kẻ gieo mầm Hắc Linh vẫn ẩn mình sau Cổ Điện Thượng Nguồn và cõi âm ty sâu thẳm. Tiểu đạo sẽ giữ lửa lò Đan Sa này cháy mãi để tiếp sức cho đạo hữu trên chặng đường sắp tới!”',
    );
  } else {
    lines.push(
      '“Bất cứ khi nào đạo hữu thu hái được linh thảo ngoài chiến địa, cứ mang về lò Đan Sa này. Tiểu đạo sẽ tinh luyện Thanh Tâm Đan và Hộ Mạch Đan, lại luôn sẵn lòng ban phúc Thanh Tâm Tĩnh Hỏa trước mỗi trận đại chiến.”',
    );
  }
  return lines;
}

export const OPENING_CUTSCENE_LINES = [
  {
    speaker: 'DIÊM LA VƯƠNG',
    text: '“Trăm năm chấp niệm dưới đáy Vong Xuyên... Linh hồn ngươi vẫn chưa tan biến.”',
  },
  {
    speaker: 'DIÊM LA VƯƠNG',
    text: '“Cầm lấy Huyết Linh Đao. Thanh tẩy thần linh sa ngã, ngai vàng Trấn Thiên Đại Nguyên Soái sẽ thuộc về ngươi.”',
  },
] as const;

export const THUY_TINH_CUTSCENE_LINES = [
  {
    speaker: 'THỦY TINH · THẦN NƯỚC BỊ THA HÓA',
    text: '“Ha ha ha...! Lại một kẻ phàm trần mang thân xác mục rữa mò xuống tận Thủy Cung này sao?”',
  },
  {
    speaker: 'THỦY TINH · THẦN NƯỚC BỊ THA HÓA',
    text: '“Ngàn năm trước Tản Viên Sơn Thần cướp đoạt lễ cưới của ta, ngàn năm sau dòng Hắc Thủy đã hóa thành cuồng nộ nhấn chìm non sông. Ngươi tưởng mảnh thép nhỏ nhoi trên tay đủ sức rẽ sóng chăng?”',
  },
  {
    speaker: 'THỦY TINH · THẦN NƯỚC BỊ THA HÓA',
    text: '“Tốt lắm! Hãy để đáy sông Bạch Đằng nuốt chửng chấp niệm của ngươi cùng muôn vàn chiến thuyền xưa cũ!”',
  },
] as const;


export const MUSICIAN_DIALOGUE_ENTRIES = [
  {
    title: 'Tiếng Đàn Đá Dưới Đáy Đầm',
    text: 'Đa tạ kiếm khách đã phá tan lớp chấp niệm trói buộc lão phu suốt bao mùa nước nổi. Bộ Thạch Cầm này vốn được các nghệ nhân cổ khắc từ mạch đá thiêng thời Hùng Vương dựng nước, dùng để hòa giải sóng gió giữa núi Tản và cửa bể.',
  },
  {
    title: 'Mối Hận Sơn Tinh – Thủy Tinh',
    text: 'Thế nhân cứ ngỡ Thủy Tinh hóa điên vì mối thù xưa, nào ngờ y hoàn toàn tỉnh táo khi dang tay đón lấy Hắc Khí để cười cợt thiên mệnh. Còn trên đỉnh non cao kia, Sơn Tinh đang gồng mình giữa biển lửa tro tàn mà chẳng hay tai ương mới chỉ bắt đầu.',
  },
  {
    title: 'Dư Âm Cõi Xa',
    text: 'Mắt lão phu tuy mù lòa từ thuở rời cung khuyết, nhưng tai vẫn nghe rõ tiếng rền vang từ những miền đất khuất nẻo phía trước. Có tiếng trống trận vọng về từ rừng cháy, tiếng chuông băng lạnh buốt phương Bắc, và cả hồi sấm cổ xưa nơi hoàng thành hoang phế.',
  },
  {
    title: 'Đạo Của Người Nghe Nhịp',
    text: 'Kiếm pháp cũng tựa như cổ nhạc vậy: kẻ nóng vội đánh sai tiết tấu tự khắc lộ sơ hở. Hãy lắng nghe khoảnh khắc lưỡi đao chạm nhau như dùi ngọc gõ lên thanh đá — chính lúc thanh âm vang lên trong trẻo nhất là lúc địch thủ suy tàn.',
  },
] as const;

export interface MusicianShopItem {
  id: 'thanh_tam_tinh_thuy' | 'thiet_bo_sam_phu' | 'nhan_hoa_am_ngoc_bich';
  kind: 'spell' | 'ring';
  soulCost: number;
}

export const MUSICIAN_SHOP_ITEMS: readonly MusicianShopItem[] = [
  { id: 'thanh_tam_tinh_thuy', kind: 'spell', soulCost: 1200 },
  { id: 'thiet_bo_sam_phu', kind: 'spell', soulCost: 1400 },
  { id: 'nhan_hoa_am_ngoc_bich', kind: 'ring', soulCost: 1800 },
];

export interface JukeboxTrackEntry {
  trackId:
    | 'hub_menu'
    | 'act1_nam_thien'
    | 'boss_act1'
    | 'act2_tan_vien'
    | 'act2_tram_thuy'
    | 'boss_tran_hac_thuy'
    | 'act2_bach_dang'
    | 'boss_thuy_tinh'
    | 'thach_cam_dong'
    | 'boss_mac_thanh_am'
    | 'boss_mac_thanh_am_p2'
    | 'act2_rung_thieng'
    | 'boss_chu_xich_viem'
    | 'boss_moc_vuong'
    | 'act2_mo_co'
    | 'boss_ly_thiet_y';
  title: string;
  subtitle: string;
  mood: string;
}

export const JUKEBOX_TRACKS: readonly JukeboxTrackEntry[] = [
  {
    trackId: 'boss_mac_thanh_am',
    title: 'Khúc Bi Ca Thạch Cầm (Nhịp Đầu)',
    subtitle: 'Thạch Cầm Sư – Mạc Thanh Âm · Song Tấu Đàn Đá & Sáo Trúc',
    mood: 'Du dương · Bi tráng',
  },
  {
    trackId: 'boss_mac_thanh_am_p2',
    title: 'Tuyệt Khúc Trấn Thủy (Nhịp Cao Trào)',
    subtitle: 'Thạch Cầm Sư – Mạc Thanh Âm · Đàn Đá, Sáo Trúc & Đàn Bầu Đối Âm',
    mood: 'Da diết · Hào hùng',
  },
  {
    trackId: 'thach_cam_dong',
    title: 'Thạch Cầm Cổ Động',
    subtitle: 'Động Đàn Đá Đáy Đầm · Giọt Nước & Thanh Đá Ngân Vang',
    mood: 'Tĩnh lặng · Huyền ảo',
  },
  {
    trackId: 'hub_menu',
    title: 'Hương Khói Đền Tản Viên',
    subtitle: 'Thánh Địa Đền Tản Viên · Đàn Tranh, Sáo Trúc & Chuông Chùa',
    mood: 'An nhiên · Hoài niệm',
  },
  {
    trackId: 'act1_nam_thien',
    title: 'Chân Cổng Nam Thiên Môn',
    subtitle: 'Hồi I · Đàn Bầu Trầm Hùng & Trống Trận Hành Quân',
    mood: 'Trang nghiêm · Kiên định',
  },
  {
    trackId: 'boss_act1',
    title: 'Huyết Chiến Cõi Âm Ti',
    subtitle: 'Nhạc Trùm Hồi I · Chiêng Đồng, Trống Trận & Kèn Cổ',
    mood: 'Oai hùng · Khốc liệt',
  },
  {
    trackId: 'act2_tan_vien',
    title: 'Gió Ngàn Bìa Rừng Tản Viên',
    subtitle: 'Hồi II · Ngũ Cung Sơn Cước · Sáo Trúc & Đàn Tranh',
    mood: 'Linh thiêng · Phóng khoáng',
  },
  {
    trackId: 'act2_tram_thuy',
    title: 'Khúc Ai Điếu Trầm Thủy',
    subtitle: 'Cánh Đồng Trầm Thủy · Đàn Bầu Ai Oán & Chiêng Đồng Ngập Lũ',
    mood: 'Bi ai · Sâu lắng',
  },
  {
    trackId: 'boss_tran_hac_thuy',
    title: 'Độc Kiếm Bến Đập Cổ',
    subtitle: 'Đô Đốc Trần Hắc Thủy · Đàn Tranh Dồn Dập & Song Loan',
    mood: 'Kịch tính · Bi tráng',
  },
  {
    trackId: 'act2_bach_dang',
    title: 'Trống Trận Đầm Lầy Bạch Đằng',
    subtitle: 'Bãi Cọc Cổ · Trống Bạch Đằng & Đàn Nguyệt Trầm Đục',
    mood: 'Căng thẳng · Hào khí',
  },
  {
    trackId: 'boss_thuy_tinh',
    title: 'Long Vương Cuồng Nộ',
    subtitle: 'Thủy Tinh – Long Vương Sa Đọa · Sóng Dữ & Kèn Trận',
    mood: 'Cuồng bạo · Bão tố',
  },
  {
    trackId: 'act2_rung_thieng',
    title: 'Bi Ca Rừng Thiêng Cháy Rụi',
    subtitle: 'Rừng Thiêng Cháy Rụi · Đàn Bầu Ai Oán & Trống Trận Trầm Hùng',
    mood: 'Thê lương · Tro tàn',
  },
  {
    trackId: 'boss_chu_xich_viem',
    title: 'Hỏa Trận Miếu Đổ',
    subtitle: 'Hỏa Quỷ Tướng Quân Chu Xích Viêm · Trống Lửa & Đàn Nguyệt Dồn Dập',
    mood: 'Dữ dội · Hừng hực',
  },
  {
    trackId: 'boss_moc_vuong',
    title: 'Cổ Mộc Nổi Giận',
    subtitle: 'Cổ Thụ Thành Tinh – Mộc Vương Thần Mộc · Trống Đại Ngàn & Đàn Bầu Bi Tráng',
    mood: 'Hùng vĩ · Cổ đại',
  },
  {
    trackId: 'act2_mo_co',
    title: 'Hầm Tro Ngàn Năm',
    subtitle: 'Mộ Cổ Tướng Quân · Trống Đồng Trầm Mặc & Sáo Trúc Đáy Mộ',
    mood: 'Trang nghiêm · U trầm',
  },
  {
    trackId: 'boss_ly_thiet_y',
    title: 'Thiết Giáp Thủ Mộ',
    subtitle: 'Hắc Giáp Cấm Vệ Lý Thiết Y · Trống Đồng Dồn Dập & Chiêng Thiết Hỏa',
    mood: 'Uy mãnh · Nung đỏ',
  },
];

export const OPENING_DIALOGUE = {
  speaker: 'DIÊM LA VƯƠNG',
  lines: [
    '“Xiềng Kim Quang khóa ta nơi Đài Phán Xét... Nam Thiên Môn đã bị phong ấn bởi kẻ phản thần.”',
    '“Cầm lấy Huyết Linh Đao. Lệnh Bài Âm Ti vẫn còn rơi dưới chân ngai đá, mang nó mở Cổng Sắt tiến về Bờ Bỉ Ngạn và Cầu Nại Hà.”',
    '“Hãy vượt qua Mạnh Bà và Vực Vạn Trượng tăm tối để đoạt Chìa Khóa Nam Thiên Môn, rồi định đoạt số phận trước cổng trời đổ nát.”',
  ],
};

export const KNIGHT_QUEST_START_DIALOGUE = {
  speaker: 'LINH HỒN KỴ SĨ VÔ DANH',
  lines: [
    '“Dừng bước, hỡi kiếm sĩ... Phía dưới Sông Lửa Âm Ti kia là chiến mã xưa của ta — Huyết Mã.”',
    '“Uống phải huyết thủy Địa Ngục, nó đã hóa thành quỷ hút máu điên loạn, giẫm nát mọi vong hồn rơi xuống tầng vực sâu nhất.”',
    '“Xin ngươi hãy xuống tận đáy Hỏa Vực giải thoát cho nó, rồi mang Vòng Cương Huyết Mã về đây. Khẩu Súng Hỏa Mai tổ truyền của ta sẽ thuộc về ngươi.”',
  ],
};

export const KNIGHT_QUEST_REMINDER_DIALOGUE = {
  speaker: 'LINH HỒN KỴ SĨ VÔ DANH',
  lines: [
    '“Huyết Mã vẫn đang gầm rú dưới đáy Huyết Hỏa Địa Ngục. Coi chừng ngọn lửa quét ngược lên trời và cú cắn hút máu của nó...”',
    '“Đoạt lấy Vòng Cương Huyết Mã rồi trở lên đây bằng những ngọn Đèn Hồn treo dọc vách đá. Ta vẫn đợi ngươi.”',
  ],
};

export const KNIGHT_QUEST_COMPLETE_DIALOGUE = {
  speaker: 'LINH HỒN KỴ SĨ VÔ DANH',
  lines: [
    '“Vòng Cương Huyết Mã... Ngươi thực sự đã chấm dứt cơn điên loạn của chiến mã ta rồi. Đa tạ, hỡi kẻ mang Huyết Linh Đao.”',
    '“Ta trao lại ngươi khẩu Súng Hỏa Mai tổ truyền của quân Đại Việt. Nay hồn ta đã có thể thanh thản tan vào tro bụi...”',
    '“Chỉ cần nổ súng đúng khoảnh khắc kẻ địch vung đao tới, tiếng hỏa mai sẽ làm chấn động tâm thần, khiến chúng lập tức lộ sơ hở chết người.”',
  ],
};

export const OLD_MAN_DISGUISED_DIALOGUE = {
  speaker: 'ÔNG LÃO QUÉT LÁ',
  lines: [
    '“Kiếm pháp khá lắm, kẻ lữ hành vô danh. Cánh cổng này đã đóng chặt từ khi trời đất nổi cơn binh lửa...”',
    '“Con đường lên Đỉnh Tản Viên phía sau Nam Thiên Môn vẫn còn vùi trong mây mù và binh đao. Cầm lấy lá bùa cũ kỹ này để phòng thân giữa chốn hỗn mang.”',
    '“Ngọn lửa Địa Ngục chỉ chịu thuần phục trước kẻ mang trí tuệ sáng suốt. Ta sẽ còn gặp lại ngươi khi cánh cổng trời mở lối...”',
  ],
};

export const DAO_SI_THU_DEN_DIALOGUE = {
  speaker: 'ĐẠO SĨ THỦ ĐỀN',
  lines: [
    '“Bần đạo kính chào kiếm khách từ cõi Âm Ty giáng lâm. Cổng kết giới kim quang này là bức tường cuối cùng bảo vệ Thánh Địa Đền Tản Viên.”',
    '“Kể từ khi màn sương Hắc Linh tràn xuống dương gian, mối thù ngàn năm giữa Sơn Tinh và Thủy Tinh đã bị tà khí khuấy động đến mất hết thần trí.”',
    '“Phía đông ngôi đền, Cánh Đồng Trầm Thủy chìm sâu trong dòng lũ độc chướng do Thủy Tinh điên loạn dâng lên, còn đỉnh núi Tản Viên thì hóa thành lò hỏa ngục phun trào tro lửa.”',
    '“Ngươi hãy ghé qua bễ rèn của Lão Tượng Thần để tôi luyện binh khí và đúc Tàn Tro Linh Hồn, trước khi bước qua cổng đá tiến vào Cánh Đồng Trầm Thủy.”',
  ],
};

export const ACT2_EXIT_GATE_DIALOGUE = {
  speaker: 'CỔNG ĐÁ ĐÔNG SƠN',
  lines: [
    '“Bên dưới bậc đá cổ là Cánh Đồng Trầm Thủy — nơi dòng nước lũ đen kịt của Thủy Tinh đang nuốt chửng từng mái đình cổ.”',
  ],
};

export const SEALED_DOCK_DIALOGUE = {
  speaker: 'BIA ĐÁ PHONG ẤN BẾN ĐÒ',
  lines: [
    '“Từ dưới đáy bến đò mịt mù vọng lên tiếng đàn đá cổ ngân nga từng hồi u huyền.”',
    '“Trên mặt bia khắc dòng cổ tự đã mòn: Chỉ khi mang tín vật của vị Long Vương ngã xuống — Tàn Tro Thủy Tinh — mặt nước đen mới chịu rẽ lối khai mở động đá ngàn năm.”',
  ],
};

export const BACH_DANG_EXIT_DIALOGUE = {
  speaker: 'CỬA CỐNG ĐẦM LẦY BẠCH ĐẰNG',
  lines: [
    '“Cánh cổng sắt nặng nề đã được kéo lên khỏi mặt Hắc Thủy. Bên dưới cửa cống là Đầm Lầy Bạch Đằng mịt mù cọc sắt cổ và sương độc.”',
  ],
};

export const DAN_DA_SEALED_DIALOGUE = {
  speaker: 'ĐÀN ĐÁ DƯỚI ĐÁY ĐẦM',
  lines: [
    '“Tiếng đàn đá vọng lên từ đáy đầm bị phong ấn.”',
    '“Những vòng sóng lam u huyền rung nhẹ theo nhịp cổ nhạc dưới lòng Hắc Thủy, tựa hồ đang chờ một khóa âm từ thế gian đánh thức.”',
  ],
};

export const ZONE4_EXIT_DIALOGUE = {
  speaker: 'LỐI LÊN RỪNG THIÊNG CHÁY RỤI',
  lines: [
    '“Phía trên bậc đá rồng là Rừng Thiêng Cháy Rụi — nơi sườn núi Tản Viên rực cháy tro lửa và dư uy Sơn Tinh vẫn còn vang vọng.”',
    '“Khu Vực 4 của Hồi II sẽ mở lối ở chương kế tiếp. Ngươi có thể trở về Lư Hương Đền Tản Viên để đúc Tàn Tro Thủy Tinh thành thần binh hoặc bí thuật trước khi tiến bước.”',
  ],
};

export const ZONE5_EXIT_DIALOGUE = {
  speaker: 'CỔNG NÚI TẢN VIÊN — ĐƯỜNG LÊN ĐỈNH THIÊNG',
  lines: [
    '“Cổ Thụ Thành Tinh đã hóa thành tro tàn, những tầng rễ phong ấn bậc đá cổ cũng theo đó rạn vỡ.”',
    '“Phía trên mây mù kia là Đỉnh Tản Viên — Khu Vực 5 của Hồi II sẽ mở lối ở chương tiếp theo. Ngươi có thể trở về Lư Hương Đền Tản Viên để đúc Tàn Tro Mộc Vương cùng Lão Tượng Thần.”',
  ],
};

export const THUY_TINH_INTRO_LINES = [
  {
    speaker: 'THỦY TINH – LONG VƯƠNG SA ĐỌA',
    text: '“Ha ha ha... Lại thêm một con rối tro tàn đi thu gom Ngũ Linh Ấn cho lũ thần linh mục nát trên đỉnh Tản Viên kia sao?”',
  },
  {
    speaker: 'THỦY TINH – LONG VƯƠNG SA ĐỌA',
    text: '“Ngàn năm trước ta đã sớm chọn hắc ám để nhìn thấu trò hề này rồi. Lại đây, để bản vương dìm tắt thứ tàn hỏa đáng thương của ngươi!”',
  },
] as const;
