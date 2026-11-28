import { PixelGridSpec } from './spriteDataPlayer';

// Colossal Underworld Emperor Diêm La Vương Palette (16-bit dark Blasphemous / Wukong register)
export const DIEM_LA_PALETTE: Record<string, string> = {
  '.': '#070306', // Deep obsidian ink outline
  's': '#181116', // Carved obsidian throne shadow
  'S': '#2b2028', // Carved stone midtone
  't': '#453540', // Carved stone highlight
  'T': '#66505e', // Stone specular edge
  // Imperial Long Bào (tattered black silk robe with gold embroidery & crimson imperial dragon stole)
  'k': '#110b0f', // Deepest black silk fold
  'K': '#22171e', // Imperial robe obsidian base
  'u': '#382631', // Robe silk highlight
  'r': '#4a0f18', // Crimson dragon-stole shadow
  'R': '#821a28', // Crimson imperial stole base
  'c': '#bd2a38', // Crimson highlight
  'C': '#e64952', // Crimson rim flare
  // Imperial Gold Embroidery, Mũ Bình Thiên & Hanging Jade/Pearl Bead Curtain (Rèm hạt ngọc)
  'g': '#69461a', // Tarnished gold shadow
  'G': '#b8822e', // Imperial gold base
  'y': '#f0c056', // Bright gold trim
  'Y': '#fff2ad', // Golden luminous highlight
  'j': '#3c7a69', // Jade bead shadow
  'J': '#84dec2', // Luminous jade pearl bead
  'p': '#b8b0a4', // Pearl bead shadow
  'P': '#f5efe6', // Gleaming white pearl bead
  // Shadowed imperial face, pale weathered hands, long dark imperial beard & glowing golden judgement eyes
  'f': '#0c070a', // Deeply shrouded imperial visage
  'h': '#4a3833', // Weathered shadowed hand shadow
  'F': '#7a6056', // Shadowed pale imperial hand highlight
  'b': '#1c171e', // Imperial beard dark strand
  'B': '#423945', // Imperial beard silvered highlight
  'e': '#f5a623', // Glowing golden eye halo
  'E': '#fff59e', // Blazing golden judgement eye core
  // Heavy glowing Kim Quang golden chain shackles on shoulders & outstretched wrists
  'z': '#cc881f', // Kim Quang golden shackle rim
  'Z': '#ffe073', // Kim Quang radiant core
};

// Shared World Prop Palette (Bronze, Stone, Lacquer, Crimson Fire, Jade, Iron)
export const PROP_PALETTE: Record<string, string> = {
  '.': '#090608',
  // Stone & moss
  's': '#241e22',
  'S': '#3c3338',
  't': '#594c53',
  'T': '#7a6a73',
  'm': '#263829',
  'M': '#415c45',
  // Bronze / gold / wood
  'w': '#361f16',
  'W': '#5c3624',
  'g': '#6e4d23',
  'G': '#b38136',
  'y': '#f0c766',
  'Y': '#fff2b8',
  // Crimson lacquer & fire
  'r': '#541219',
  'R': '#8f1d26',
  'c': '#d93030',
  'o': '#f07126',
  'f': '#ffbe3b',
  // Iron & steel
  'i': '#26242b',
  'I': '#474552',
  'k': '#787787',
  'K': '#c2c4d4',
  'v': '#e62938',
  // Jade/spirit
  'j': '#3a7a6e',
  'J': '#7ae0cc',
};

function makeGrid(palette: Record<string, string>, rows: string[]): PixelGridSpec {
  const height = rows.length;
  const width = Math.max(...rows.map((r) => r.length));
  return { width, height, palette, rows: rows.map((r) => r.padEnd(width, ' ')) };
}

// --- DIÊM LA VƯƠNG (96x96 Colossal Open-Silhouette Underworld Emperor — drawn at exact 3x native pixel magnification!) ---
// NO boxy wall around him: pure regal silhouette of:
// - Flat imperial Mũ Bình Thiên crown with golden dragon finials & 11 hanging jade/pearl bead curtains (rèm hạt ngọc)
// - Veiled dark imperial visage with blazing golden eyes & cascading silver-black beard
// - Broad ornate gold-and-obsidian Long Bào shoulders + outstretched wide sleeves & clawed imperial hands
// - Crimson imperial dragon stole with gold medallions & ragged tattered Long Bào hem
// - 4 glowing Kim Quang golden shackles on shoulders (cols 19 & 76, row 36) and wrists (cols 9 & 86, row 56)
export const DIEM_LA_SPRITE: PixelGridSpec = makeGrid(DIEM_LA_PALETTE, [
  '                                                                                                ',
  '                                          ............                                          ',
  '                                       ...gGGyyyyyyGGg...                                       ',
  '                                     ..gGGyyYYYYYYYYyyGGg..                                     ',
  '                ................................................................                ',
  '             ...gGGyyyyyyyyyyyyyyyyyyyyYYYYYYYYYYYYYYYYyyyyyyyyyyyyyyyyyyyyyyGGg...             ',
  '            .gGGyyYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYyyGGg.            ',
  '            .gGGggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggGGg.            ',
  '             ..gG.J..P..J..P..J..P..J..P..J..P..J..P..J..P..J..P..J..P..J..P..Gg..              ',
  '               .g.j..p..j..p..j..p..j..p..j..p..j..p..j..p..j..p..j..p..j..p..g.                ',
  '                 .J..P..J..P..J..P..J..P..J..P..J..P..J..P..J..P..J..P..J..P..                  ',
  '                 .j..p..j..p..j..p..j..p..j..p..j..p..j..p..j..p..j..p..j..p..                  ',
  '                 .J..P..J..P..J.ff.P..J.ff.P..J.ff.P..J.ff.P..J..P..J..P..J..P.                 ',
  '                 .j..p..j..p..j.ff.p..j.ff.p..j.ff.p..j.ff.p..j..p..j..p..j..p.                 ',
  '                 .J..P..J..P..ffJ..P.fffJ..P.fffJ..P.fffJ..P.ff..P..J..P..J..P.                 ',
  '                 .j..p..j..p..ffj..p.fffj..p.fffj..p.fffj..p.ff..p..j..p..j..p.                 ',
  '                 .J..P..J..P..ffffffffff.eEEe.fffff.eEEe.ffffffffff.J..P..J..P.                 ',
  '                 .j..p..j..p..ffffffffffeEEEEefffffeEEEEeffffffffff.j..p..j..p.                 ',
  '                 .J..P..J..P..ffffffffff.eeee.fffff.eeee.ffffffffff.J..P..J..P.                 ',
  '                 .j..p..j..p...fffffffffffffffffffffffffffffffffff..j..p..j..p.                 ',
  '                 .y..y..y..y....fffffffffffffffffffffffffffffffff...y..y..y..y.                 ',
  '                 .g..g..g..g.....fffffff..bbbbbbbbbbbbb..fffffff....g..g..g..g.                 ',
  '                                 .fffff.bbBBbbbbbbbbbBBbb.fffff.                                ',
  '                                  .ffff.bBbbbBBBBBBBbbbBb.ffff.                                 ',
  '                                   .fff.bBb.bBbbbbbBb.bBb.fff.                                  ',
  '                                    ..gGbBb.bBbbBbbBb.bBbGg..                                   ',
  '                                   ..gGybBb.bBbbBbbBb.bBbyGg..                                  ',
  '                                 ..gGyyGbBb.bBbbBbbBb.bBbGyyGg..                                ',
  '                              ...gGyyGGkbBb.bBbbBbbBb.bBbkGGyyGg...                             ',
  '                           ...gGGyyGGKKkbBb..bBbbbBb..bBbkKKGGyyGGg...                          ',
  '                        ...gGGyyGGKKuuKKbBb..bBbbbBb..bBbKKuuKKGGyyGGg...                       ',
  '                     ...gGGyyGGKKuuuKKKggbBb..bBbbB..bBbggKKKuuuKKGGyyGGg...                    ',
  '                  ...gGGyyGGKKuuuuKKKKggGgbB...bbb...BbgGggKKKKuuuuKKGGyyGGg...                 ',
  '                ..gGGyyGGKKuuuuKKKKggGGrRRbB...bbb...BbrRRrGGggKKKKuuuuKKGGyyGGg..              ',
  '               .gGyyGGKKuuuuKKKKggGyrRRRccRb....b....bRccRRRrryGggKKKKuuuuKKGGyyGg.             ',
  '              .gGyGKKuuuKK.zZZz.GyrRRccCGyGrr.......rrGyGCccRRryG.zZZz.KKuuuKKGyGg.             ',
  '             .gGyKKuuKKk..zZYYZz.rRRcCGyYYyGrr.....rrGyYYyGCcRRr.zZYYZz..kKKuuKKyGg.            ',
  '            .gGKKuuKKkk..zZYzZYz.rRRcCGyYYyGrr.....rrGyYYyGCcRRr.zZYzZYz..kkKKuuKKGg.           ',
  '           .gGKKuuKKkk...zZYYZz..rRRccCGyyGccr.....rccGyyGCccRRr..zZYYZz...kkKKuuKKGg.          ',
  '          .gGKKuuKKkk.....zZZz...rRRRccCGGCccrr...rrccCGGCccRRRr...zZZz.....kkKKuuKKGg.         ',
  '         .gGKKuuKKkk...kKKKKKKk..kKKgGrRRRRcccrrrrrcccRRRRrGgKKk..kKKKKKKk...kkKKuuKKGg.        ',
  '        .gGKKuuKKkk..kKKuuuuKKKk.kKKgGrRRccCGyyyyyyyGCccRRrGgKKk.kKKKuuuuKKk..kkKKuuKKGg.       ',
  '       .gGKKuuKKkk..kKKuuuKKKKKk.kKKgGrRRcCGyyYYYYYyyGCcRRrGgKKk.kKKKKKuuuKKk..kkKKuuKKGg.      ',
  '      .gGKKuuKKkk..kKKuuKKKKKKk..kKKgGrRRcCGyyYyyyYyyGCcRRrGgKKk..kKKKKKKuuKKk..kkKKuuKKGg.     ',
  '     .gGKKuuKKkk..kKKuuKKKKKk....kKKgGrRRccCGyyyyyyyGCccRRrGgKKk....kKKKKKuuKKk..kkKKuuKKGg.    ',
  '    .gGKKuuKKkk..kKKuuKKKKk.     .kKKgGrRRRccCGGGGGccCRRRrGgKKk.     .kKKKKuuKKk..kkKKuuKKGg.   ',
  '   .gGKKuuKKkk..kKKuuKKKk.       .kKKgGrRRRRccccCCCCCcRRRRrGgKKk.       .kKKKuuKKk..kkKKuuKKGg.  ',
  '  .gGKKuuKKk...kKKuuKKk.         .kKKgGrRRccCGyyyyyGCccRRrGgKKk.         .kKKuuKKk...kKKuuKKGg. ',
  '  .gKKuuKKk...kKKuuKKk.          .kKKgGrRRcCGyYYYYYyGCcRRrGgKKk.          .kKKuuKKk...kKKuuKKg. ',
  ' .gKKuuKKk...kKKuuKKk.           .kKKgGrRRcCGyYyyyYyGCcRRrGgKKk.           .kKKuuKKk...kKKuuKKg.',
  ' .kKKuKKk...kKKuuKKk.            .kKKgGrRRccCGyyyyyGCccRRrGgKKk.            .kKKuuKKk...kKKuKKk.',
  ' .kKKuKK...kKKuuKKk.             .kKKgGrRRRccCGGGGGccCRRRrGgKKk.             .kKKuuKKk...KKuKKk.',
  '  .kKKk...zZYYZz.k.              .kKKgGrRRRRcccccccccRRRRrGgKKk.              .k.zZYYZz...kKKk. ',
  '  .kKK...zZYzZYz..               .kKKgGrRRccCGyyyyyGCccRRrGgKKk.               ..zZYzZYz...KKk. ',
  '   .k...zZYYZYYZz.               .gGyyyyGGGGGGyyyyyGGGGGGyyyyGg.               .zZYYZYYZz...k.  ',
  '   ....zZYzZZzZYz.               .gGyyyyyyyyYYYYYYYYYyyyyyyyyGg.               .zZYzZZzZYz....  ',
  '       .zZYYZYYZz.               .gGggggGGGGGGyyyyyGGGGGGggggGg.               .zZYYZYYZz.      ',
  '        .zZYYYZz.                .kKKgGrRRRRcccccccccRRRRrGgKKk.                .zZYYYZz.       ',
  '        ..zZZZz..                .kKKgGrRRccCGyyyyyGCccRRrGgKKk.                ..zZZZz..       ',
  '        .hFFhFFh.                .kKKgGrRRcCGyYYYYYyGCcRRrGgKKk.                .hFFhFFh.       ',
  '       .hFFh.hFFh.               .kKKgGrRRcCGyYyyyYyGCcRRrGgKKk.               .hFFh.hFFh.      ',
  '       .hFh. .hFFh.             .kKKugGrRRccCGyyyyyGCccRRrGguKKk.             .hFFh. .hFh.      ',
  '       .hh.   .hFh.             .kKKugGrRRRccCGGGGGccCRRRrGguKKk.             .hFh.   .hh.      ',
  '        ..     .h.             .kKKuugGrRRRRcccccccccRRRRrGguuKKk.             .h.     ..       ',
  '                               .kKKuugGrRRccCGyyyyyGCccRRrGguuKKk.                              ',
  '                              .kKKuuugGrRRcCGyYYYYYyGCcRRrGguuuKKk.                             ',
  '                              .kKKuuugGrRRcCGyYyyyYyGCcRRrGguuuKKk.                             ',
  '                             .kKKuuKKgGrRRccCGyyyyyGCccRRrGgKKuuKKk.                            ',
  '                             .kKKuuKKgGrRRRccCGGGGGccCRRRrGgKKuuKKk.                            ',
  '                            .kKKuuKKKgGrRRRRcccccccccRRRRrGgKKKuuKKk.                           ',
  '                            .kKKuuKKKgGrRRccCGyyyyyGCccRRrGgKKKuuKKk.                           ',
  '                           .kKKuuKKKKgGrRRcCGyYYYYYyGCcRRrGgKKKKuuKKk.                          ',
  '                           .kKKuuKKKKgGrRRccCGyyyyyGCccRRrGgKKKKuuKKk.                          ',
  '                          .kKKuuKKKKKgGrRRRccCGGGGGccCRRRrGgKKKKKuuKKk.                         ',
  '                          .kKKuuKKKKk.gGrRRRRcccccccRRRRrGg.kKKKKuuKKk.                         ',
  '                         .kKKuuKKKKk. .gGrRRccCyyyCccRRrGg. .kKKKKuuKKk.                        ',
  '                         .kKKuuKKKk.  .gGrRRccCyyyCccRRrGg.  .kKKKuuKKk.                        ',
  '                        .kKKuuKKKk.    .gGrRRRcccccRRRrGg.    .kKKKuuKKk.                       ',
  '                        .kKKuKKKk.     .gGrRRRRcccRRRRrGg.     .kKKKuKKk.                       ',
  '                       .kKKuKKk..       .gGrRRcCCCcRRrGg.       ..kKKuKKk.                      ',
  '                       .kKKuKk.         ..gGrRRcccRRrGg..         .kKuKKk.                      ',
  '                      .kKKuK..            .gGrRRRRRrGg.            ..KuKKk.                     ',
  '                      .kKKk.               ..gGrRRrGg..               .kKKk.                    ',
  '                     .kKKk.                  ..grrg..                  .kKKk.                   ',
  '                     .kKk.                     .rr.                     .kKk.                   ',
  '                    ..kk.                       ..                       .kk..                  ',
  '               ......sSS..................................................SSs......             ',
  '             ..sSSSttTTTTttttttttttttttttttttttttttttttttttttttttttttttttTTTTttSSSs..           ',
  '           ..sSSSttTTtSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSStTTttSSSs..         ',
  '          .sSSSSSSsSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSsSSSSSSSs.         ',
  '         .sSSSttTTtTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTtTTttSSSs.         ',
  '        .sSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSs.        ',
  '       .sSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSs.       ',
  '       .ssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssssss.       ',
  '       ..................................................................................       ',
  '                                                                                                ',
]);

// --- BAKED PIXEL-ART WORLD PROPS ---

// Bệ Đá Cắm Huyết Linh Đao (36x41)
export const PROP_ALTAR_WITH_BLADE = makeGrid(PROP_PALETTE, [
  '                ....                ',
  '               .gGyg.               ',
  '                .rR.                ',
  '                .rR.                ',
  '                .rR.                ',
  '                .rR.                ',
  '            ....gGyg....            ',
  '           .gGGyyYYyyGGg.           ',
  '            ....iKvi....            ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '               .iKvi.               ',
  '        ........iKvi........        ',
  '       .sSTTTTttivvittTTTTss.       ',
  '      .sSTttSSSSrrrrSSSSttTSs.      ',
  '      .sSsmMSSSSSSSSSSSSmMsSs.      ',
  '       .sSSsSSSSSSSSSSSSsSSs.       ',
  '        .sSsSSssSSSSssSSsSs.        ',
  '       ..sSsSSssSSSSssSSsSs..       ',
  '      .sSTttSSSSSSSSSSSSSttTSs.     ',
  '     .sSTttSSSSSSSSSSSSSSSttTSs.    ',
  '    .sSStmMSSSSSSSSSSSSSSSSmtSSs.   ',
  '    .sSSsSSSSSSSSSSSSSSSSSSSsSSs.   ',
  '   .sSTttTTTTTTTTTTTTTTTTTTTTttTS.  ',
  '  .sSTttSSSSSSSSSSSSSSSSSSSSSSttTS. ',
  '  .sSsmMSSSSSSSSSSSSSSSSSSSSSSmMsS. ',
  '  .sssssssssssssssssssssssssssssss. ',
  '  ................................. ',
]);

export const PROP_ALTAR_EMPTY = makeGrid(PROP_PALETTE, [
  '        ....................        ',
  '       .sSTTTTttivvittTTTTss.       ',
  '      .sSTttSSSSrrrrSSSSttTSs.      ',
  '      .sSsmMSSSSSSSSSSSSmMsSs.      ',
  '       .sSSsSSSSSSSSSSSSsSSs.       ',
  '        .sSsSSssSSSSssSSsSs.        ',
  '       ..sSsSSssSSSSssSSsSs..       ',
  '      .sSTttSSSSSSSSSSSSSttTSs.     ',
  '     .sSTttSSSSSSSSSSSSSSSttTSs.    ',
  '    .sSStmMSSSSSSSSSSSSSSSSmtSSs.   ',
  '    .sSSsSSSSSSSSSSSSSSSSSSSsSSs.   ',
  '   .sSTttTTTTTTTTTTTTTTTTTTTTttTS.  ',
  '  .sSTttSSSSSSSSSSSSSSSSSSSSSSttTS. ',
  '  .sSsmMSSSSSSSSSSSSSSSSSSSSSSmMsS. ',
  '  .sssssssssssssssssssssssssssssss. ',
  '  ................................. ',
]);

// Lệnh Bài Âm Ti (16x22)
export const PROP_LENH_BAI = makeGrid(PROP_PALETTE, [
  '      ....      ',
  '     .gGyg.     ',
  '    .gG..Gg.    ',
  '   ..gGyyGg..   ',
  '  .gGyRRRRyGg.  ',
  '  .gGRrYYrRGg.  ',
  '  .gGRYrrYRGg.  ',
  '  .gGRrYYrRGg.  ',
  '  .gGRYrrYRGg.  ',
  '  .gGRrYYrRGg.  ',
  '  .gGRRRRRRGg.  ',
  '  .gGyyyyyyGg.  ',
  '   ..gGyyGg..   ',
  '     ..rR..     ',
  '      .rRc.     ',
  '     .rRcR.     ',
  '     .r..R.     ',
  '                ',
  '  ............  ',
  ' .sSTTTTTTTTTS. ',
  ' .sSSSSSSSSSSS. ',
  ' .............. ',
]);

// Rương Cổ Vong Xuyên — Closed (28x19) & Open (28x21)
export const PROP_CHEST_CLOSED = makeGrid(PROP_PALETTE, [
  '    ....................    ',
  '   .gGyyyyyyyyyyyyyyyyGg.   ',
  '  .gGwRRRRRRRRRRRRRRRRwGg.  ',
  '  .gGWRRRRRgGyyGgRRRRRWGg.  ',
  ' .gGWRRRRRRgGyYgGRRRRRRWGg. ',
  ' .gGyyyyyyyyyyyyyyyyyyyyGg. ',
  ' .gGwWWWWWWgGyyGgWWWWWWwGg. ',
  ' .gGWRRRRRRgGyYgGRRRRRRWGg. ',
  ' .gGWRRRRRRgGyyGgRRRRRRWGg. ',
  ' .gGWRRRRRRgG..GgRRRRRRWGg. ',
  ' .gGWRRRRRRggggggRRRRRRWGg. ',
  ' .gGWRRRRRRRRRRRRRRRRRRWGg. ',
  ' .gGwWWWWWWWWWWWWWWWWWWwGg. ',
  ' .gGyyyyyyyyyyyyyyyyyyyyGg. ',
  ' .gGwRRRRRRRRRRRRRRRRRRwGg. ',
  ' .gGwWWWWWWWWWWWWWWWWWWwGg. ',
  ' .gggggggggggggggggggggggg. ',
  '  .gGg.              .gGg.  ',
  '  .....              .....  ',
]);

export const PROP_CHEST_OPEN = makeGrid(PROP_PALETTE, [
  '   ......................   ',
  '  .gGyyyyyyyyyyyyyyyyyyGg.  ',
  '  .gGwWWWWWWWWWWWWWWWWwGg.  ',
  '  .gGwwwwwwwwwwwwwwwwwwGg.  ',
  '   ......................   ',
  '  .gGyyyyyyyyyyyyyyyyyyGg.  ',
  ' .gG....................Gg. ',
  ' .gG.cRRccRRc..cRRccRRc.Gg. ',
  ' .gGyyyyyyyyyyyyyyyyyyyyGg. ',
  ' .gGwWWWWWWgGyyGgWWWWWWwGg. ',
  ' .gGWRRRRRRgGyYgGRRRRRRWGg. ',
  ' .gGWRRRRRRgGyyGgRRRRRRWGg. ',
  ' .gGWRRRRRRggggggRRRRRRWGg. ',
  ' .gGWRRRRRRRRRRRRRRRRRRWGg. ',
  ' .gGwWWWWWWWWWWWWWWWWWWwGg. ',
  ' .gGyyyyyyyyyyyyyyyyyyyyGg. ',
  ' .gGwRRRRRRRRRRRRRRRRRRwGg. ',
  ' .gGwWWWWWWWWWWWWWWWWWWwGg. ',
  ' .gggggggggggggggggggggggg. ',
  '  .gGg.              .gGg.  ',
  '  .....              .....  ',
]);

// Lư Hương Chấp Niệm (Ornate Three-Legged Bronze Dragon Censer — 38x29, flames rendered dynamically on top)
export const PROP_SHRINE_CENSER = makeGrid(PROP_PALETTE, [
  '                                      ',
  '       ....                ....       ',
  '      .gGyg.              .gGyg.      ',
  '     .gGy.Gg..............gG.yGg.     ',
  '     .gG.gGyyyyyyyyyyyyyyyyGg.Gg.     ',
  '     .gG.gGGggggggggggggggGGg.Gg.     ',
  '     .gG.gG.ccoooffffooocc.Gg.Gg.     ',
  '      .gGgGggggggggggggggggGgGg.      ',
  '       .gGyyyyyyyyyyyyyyyyyyGg.       ',
  '       .gGGgGGGgyyGGyygGGGgGGg.       ',
  '       .gGggGygGggGGggGyGgGgGg.       ',
  '       .gGGgGGGgyyGGyygGGGgGGg.       ',
  '        .gGGggggggggggggggGGg.        ',
  '         .gGyyyyyyyyyyyyyyGg.         ',
  '         .gGGggggggggggggGGg.         ',
  '          ..gGgg.gGgg.gGgg..          ',
  '           .gGyg.gGyg.gGyg.           ',
  '          .gGGg. .gGg. .gGGg.         ',
  '          .gGg.  .gGg.  .gGg.         ',
  '         .gGGg.  .gGg.  .gGGg.        ',
  '         .gGg.   .gGg.   .gGg.        ',
  '     .....ggg.....ggg.....ggg.....    ',
  '    .sSTTTTTTTTTTTTTTTTTTTTTTTTTTS.   ',
  '   .sSTttSSSSSSSSSSSSSSSSSSSSSSttTS.  ',
  '  .sSStmMSSSSSSSSSSSSSSSSSSSSSSmtSSs. ',
  '  .sSSsSSSSSSSSSSSSSSSSSSSSSSSSSsSSs. ',
  ' .sSTttTTTTTTTTTTTTTTTTTTTTTTTTTTttTS.',
  ' .sSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSS.',
  ' .................................... ',
]);

// East-Asian Stone Lantern (Đèn Lồng Đá Cổ Trang — 18x27)
export const PROP_STONE_LANTERN = makeGrid(PROP_PALETTE, [
  '       ....       ',
  '      .sTTs.      ',
  '    ..sSTTSs..    ',
  '  ..sSTtTTtTSs..  ',
  ' .sSTtSSSSSStTSs. ',
  ' ..ssssssssssss.. ',
  '    .sS.oo.Ss.    ',
  '    .sSoffoSs.    ',
  '    .sSoYYoSs.    ',
  '    .sSoffoSs.    ',
  '    .sS.oo.Ss.    ',
  '   ..sSTTTTSs..   ',
  '  .sSTtSSSSStTS.  ',
  '   ..ssssssss..   ',
  '      .sSTs.      ',
  '      .sSTs.      ',
  '      .sSTs.      ',
  '      .sSTs.      ',
  '      .sSTs.      ',
  '      .sSTs.      ',
  '      .sSTs.      ',
  '     .sSTTSs.     ',
  '    .sSTtTTSs.    ',
  '   .sSTtSSStTS.   ',
  '  .sSSmMSSSSmSS.  ',
  '  .ssssssssssss.  ',
  '  ..............  ',
]);

// Hanging Crimson Silk Temple Lantern (Đèn Lồng Đỏ — 14x18)
export const PROP_SILK_LANTERN = makeGrid(PROP_PALETTE, [
  '     .gGg.    ',
  '    .gGyyg.   ',
  '   .rRRRRRr.  ',
  '  .rRRcccRRr. ',
  ' .rRRcoooRRRr.',
  ' .rRcofffocRr.',
  ' .rRcofYfocRr.',
  ' .rRcofYfocRr.',
  ' .rRcofffocRr.',
  ' .rRRcoooRRRr.',
  '  .rRRcccRRr. ',
  '   .rRRRRRr.  ',
  '    .gGyyg.   ',
  '     .gGg.    ',
  '      .rR.    ',
  '      .rc.    ',
  '     .r.Rc.   ',
  '     .r..R.   ',
]);

// Bỉ Ngạn Red Spider Lily Flower (12x12)
export const PROP_BI_NGAN = makeGrid(PROP_PALETTE, [
  '  .c.  .c.  ',
  ' .c.R..R.c. ',
  '  .RcRRcR.  ',
  ' .cRRccRRc. ',
  '  ..rRRr..  ',
  '    .mm.    ',
  '     .m.    ',
  '     .M.    ',
  '     .m.    ',
  '    .mM.    ',
  '     .m.    ',
  '    ....    ',
]);
