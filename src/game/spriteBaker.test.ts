import test from 'node:test';
import assert from 'node:assert/strict';
import { decodePixelGrid } from './spriteBaker';
import { PLAYER_SPRITES } from './spriteDataPlayer';
import {
  OAN_HON_SPRITES,
  QUY_SAI_SPRITES,
  VONG_HON_SPRITES,
} from './spriteDataEnemies';
import {
  DIEM_LA_SPRITE,
  PROP_ALTAR_EMPTY,
  PROP_ALTAR_WITH_BLADE,
  PROP_BI_NGAN,
  PROP_CHEST_CLOSED,
  PROP_CHEST_OPEN,
  PROP_LENH_BAI,
  PROP_SHRINE_CENSER,
  PROP_SILK_LANTERN,
  PROP_STONE_LANTERN,
} from './spriteDataWorld';

test('Protagonist sprites meet >=32x38 high-detail spec and decode with zero unmapped glyphs', () => {
  const requiredFrames = [
    'idle_0',
    'idle_1',
    'run_0',
    'run_1',
    'run_2',
    'run_3',
    'jump',
    'fall',
    'dash',
    'parry',
    'slash_1',
    'slash_2',
    'slash_3',
    'drink',
    'kneel',
    'kneel_unarmed',
    'dead',
  ];
  for (const name of requiredFrames) {
    const spec = PLAYER_SPRITES[name];
    assert.ok(spec, `Missing player frame ${name}`);
    assert.ok(spec.width >= 32, `Player ${name} width ${spec.width} < 32`);
    assert.ok(spec.height >= 38, `Player ${name} height ${spec.height} < 38`);
    const decoded = decodePixelGrid(spec);
    assert.deepEqual(
      decoded.unknownGlyphs,
      [],
      `Unknown glyphs in player ${name}: ${decoded.unknownGlyphs.join(',')}`,
    );
    assert.ok(decoded.pixels.length > 100, `Player ${name} has too few pixels`);
    assert.ok(decoded.bottomRow > 10 && decoded.bottomRow <= spec.height);
  }
});

test('Enemy sprites meet high-detail spec (Vong Hồn >= 32x38, Quỷ Sai >= 48x56) and decode cleanly', () => {
  for (const [name, spec] of Object.entries(VONG_HON_SPRITES)) {
    assert.ok(spec.width >= 32 && spec.height >= 38, `Vong Hồn ${name} too small`);
    const decoded = decodePixelGrid(spec);
    assert.deepEqual(decoded.unknownGlyphs, [], `Unknown glyphs in Vong Hồn ${name}`);
    assert.ok(decoded.pixels.length > 130);
    assert.ok(decoded.bottomRow > 10 && decoded.bottomRow <= spec.height);
  }

  for (const [name, spec] of Object.entries(QUY_SAI_SPRITES)) {
    assert.ok(spec.width >= 48, `Quỷ Sai ${name} width < 48`);
    assert.ok(spec.height >= 56, `Quỷ Sai ${name} height < 56`);
    const decoded = decodePixelGrid(spec);
    assert.deepEqual(decoded.unknownGlyphs, [], `Unknown glyphs in Quỷ Sai ${name}`);
    assert.ok(decoded.pixels.length > 420);
    assert.ok(decoded.bottomRow > 20 && decoded.bottomRow <= spec.height);
  }

  for (const [name, spec] of Object.entries(OAN_HON_SPRITES)) {
    const decoded = decodePixelGrid(spec);
    assert.deepEqual(decoded.unknownGlyphs, [], `Unknown glyphs in Oán Hồn ${name}`);
    assert.ok(decoded.pixels.length > 90);
  }
});

test('Diêm La Vương (>=96x96 open-silhouette) and all world props decode with zero unknown glyphs', () => {
  assert.ok(DIEM_LA_SPRITE.width >= 96, `Diêm La width ${DIEM_LA_SPRITE.width} < 96`);
  assert.ok(DIEM_LA_SPRITE.height >= 96, `Diêm La height ${DIEM_LA_SPRITE.height} < 96`);
  const diemLa = decodePixelGrid(DIEM_LA_SPRITE);
  assert.deepEqual(
    diemLa.unknownGlyphs,
    [],
    `Unknown glyphs in Diêm La Vương: ${diemLa.unknownGlyphs.join(',')}`,
  );
  assert.ok(diemLa.pixels.length > 2600);

  const props = [
    ['altar_blade', PROP_ALTAR_WITH_BLADE],
    ['altar_empty', PROP_ALTAR_EMPTY],
    ['lenh_bai', PROP_LENH_BAI],
    ['chest_closed', PROP_CHEST_CLOSED],
    ['chest_open', PROP_CHEST_OPEN],
    ['shrine', PROP_SHRINE_CENSER],
    ['stone_lantern', PROP_STONE_LANTERN],
    ['silk_lantern', PROP_SILK_LANTERN],
    ['bi_ngan', PROP_BI_NGAN],
  ] as const;

  for (const [label, spec] of props) {
    const decoded = decodePixelGrid(spec);
    assert.deepEqual(
      decoded.unknownGlyphs,
      [],
      `Unknown glyphs in prop ${label}: ${decoded.unknownGlyphs.join(',')}`,
    );
    assert.ok(decoded.pixels.length > 20);
  }
});
