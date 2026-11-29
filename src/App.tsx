import { useEffect, useRef, useState } from 'react';
import { BlacksmithModal } from './components/BlacksmithModal';
import { FerrymanModal } from './components/FerrymanModal';
import { GameHud } from './components/GameHud';
import { InventoryModal } from './components/InventoryModal';
import {
  DeathBannerOverlay,
  GuideModal,
  OutcomeModal,
  PauseModal,
  PoetryStatueModal,
} from './components/Overlays';
import { ShrineModal } from './components/ShrineModal';
import { TitleScreen } from './components/TitleScreen';
import { TutorialCardModal } from './components/TutorialCardModal';
import { GameEngine } from './game/engine';
import { FerrymanGoodId } from './game/rules';
import {
  ArmorId,
  BossAshId,
  ConsumableId,
  HerbId,
  HudSnapshot,
  InfusionEmberId,
  MapId,
  RangedWeaponId,
  RingId,
  ShrineLocationId,
  SpellId,
  StatKey,
  WeaponId,
  WeaponInfusionId,
} from './game/types';

declare global {
  interface Window {
    startGame: () => void;
    continueFromSave: () => void;
    resetAct1: (startPlaying?: boolean) => boolean;
    hardResetSave: (startPlaying?: boolean) => boolean;
    toggleInventory: () => void;
    restAtShrine: (shrineId?: ShrineLocationId) => void;
    closeShrine: () => void;
    brewPotion: (selectedHerbs?: HerbId[]) => boolean;
    upgradeGourdCharges: () => boolean;
    upgradeGourdPotency: () => boolean;
    forgeWeapon: (weaponId?: WeaponId) => boolean;
    forgeArmor: (armorId?: ArmorId) => boolean;
    levelUpStat: (stat: StatKey) => boolean;
    equipWeapon: (weaponId: WeaponId) => boolean;
    equipRangedWeapon: (rangedId: RangedWeaponId) => boolean;
    buyWeapon: (weaponId: WeaponId) => boolean;
    buyRangedWeapon: (rangedId: RangedWeaponId) => boolean;
    buyArmor: (armorId: ArmorId) => boolean;
    buyRing: (ringId: RingId) => boolean;
    talkToBlacksmith: () => { unlockedJustNow: boolean };
    buyFerrymanGoods: (goodId: FerrymanGoodId) => boolean;
    equipArmor: (armorId: ArmorId) => boolean;
    equipRing: (ringId: RingId, slotIndex: 0 | 1) => boolean;
    unequipRing: (slotIndex: 0 | 1) => boolean;
    equipSpell: (spellId: SpellId) => boolean;
    unequipSpell: (spellId: SpellId) => boolean;
    cycleSpell: () => boolean;
    consumeBossAsh: (ashId: BossAshId) => boolean;
    transmuteBossAsh: (ashId: BossAshId, targetKind: 'weapon' | 'spell') => boolean;
    handInEmber: (emberId: InfusionEmberId) => boolean;
    infuseWeapon: (weaponId: WeaponId, infusionId: WeaponInfusionId) => boolean;
    forgeWeaponAtBlacksmith: (weaponId?: WeaponId) => boolean;
    forgeArmorAtBlacksmith: (armorId?: ArmorId) => boolean;
    beginAct2SkyFallCutscene: () => void;
    craftConsumable: (id: ConsumableId) => boolean;
    travelToShrine: (locationId: ShrineLocationId) => boolean;
    useConsumable: (id: ConsumableId) => boolean;
    useActiveQuickItem: () => boolean;
    cycleQuickItem: () => void;
    fireFlintlock: () => void;
    castSpell: () => void;
    respawn: () => void;
    toggleGuide: () => void;
  }
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [hud, setHud] = useState<HudSnapshot | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new GameEngine(canvas, (snapshot) => {
      setHud(snapshot);
    });
    engineRef.current = engine;

    // Bind mandatory global UI functions on window.* to guarantee zero ReferenceError
    window.startGame = () => engine.startNewGame();
    window.continueFromSave = () => engine.continueFromSave();
    window.resetAct1 = (startPlaying = true) => engine.resetAct1(startPlaying);
    window.hardResetSave = (startPlaying = false) => engine.hardResetSave(startPlaying);
    window.toggleInventory = () => engine.toggleInventory();
    window.restAtShrine = (shrineId?: ShrineLocationId) => engine.restAtShrine(shrineId);
    window.closeShrine = () => engine.closeShrine();
    window.brewPotion = (selectedHerbs?: HerbId[]) => {
      const herbs = selectedHerbs ?? engine.getHudSnapshot().inventory.steepedHerbs;
      return engine.brewPotion(herbs);
    };
    window.upgradeGourdCharges = () => engine.upgradeGourdCharges();
    window.upgradeGourdPotency = () => engine.upgradeGourdPotency();
    window.forgeWeapon = (weaponId?: WeaponId) => engine.forgeWeapon(weaponId);
    window.forgeArmor = (armorId?: ArmorId) => engine.forgeArmor(armorId);
    window.levelUpStat = (stat: StatKey) => engine.levelUpStat(stat);
    window.equipWeapon = (weaponId: WeaponId) => engine.equipWeapon(weaponId);
    window.equipRangedWeapon = (rangedId: RangedWeaponId) => engine.equipRangedWeapon(rangedId);
    window.buyWeapon = (weaponId: WeaponId) => engine.buyWeapon(weaponId);
    window.buyRangedWeapon = (rangedId: RangedWeaponId) => engine.buyRangedWeapon(rangedId);
    window.buyArmor = (armorId: ArmorId) => engine.buyArmor(armorId);
    window.buyRing = (ringId: RingId) => engine.buyRing(ringId);
    window.talkToBlacksmith = () => engine.talkToBlacksmith();
    window.buyFerrymanGoods = (goodId: FerrymanGoodId) => engine.buyFerrymanGoods(goodId);
    window.equipArmor = (armorId: ArmorId) => engine.equipArmor(armorId);
    window.equipRing = (ringId: RingId, slotIndex: 0 | 1) => engine.equipRing(ringId, slotIndex);
    window.unequipRing = (slotIndex: 0 | 1) => engine.unequipRing(slotIndex);
    window.equipSpell = (spellId: SpellId) => engine.equipSpell(spellId);
    window.unequipSpell = (spellId: SpellId) => engine.unequipSpell(spellId);
    window.cycleSpell = () => engine.cycleSpell();
    window.consumeBossAsh = (ashId: BossAshId) => engine.consumeBossAsh(ashId);
    window.transmuteBossAsh = (ashId: BossAshId, targetKind: 'weapon' | 'spell') =>
      engine.transmuteBossAsh(ashId, targetKind);
    window.handInEmber = (emberId: InfusionEmberId) => engine.handInEmber(emberId);
    window.infuseWeapon = (weaponId: WeaponId, infusionId: WeaponInfusionId) =>
      engine.infuseWeapon(weaponId, infusionId);
    window.forgeWeaponAtBlacksmith = (weaponId?: WeaponId) =>
      engine.forgeWeaponAtBlacksmith(weaponId);
    window.forgeArmorAtBlacksmith = (armorId?: ArmorId) =>
      engine.forgeArmorAtBlacksmith(armorId);
    window.beginAct2SkyFallCutscene = () => engine.beginAct2SkyFallCutscene();
    window.craftConsumable = (id: ConsumableId) => engine.craftConsumable(id);
    window.travelToShrine = (locationId: ShrineLocationId) => engine.travelToShrine(locationId);
    window.useConsumable = (id: ConsumableId) => engine.useConsumable(id);
    window.useActiveQuickItem = () => engine.useActiveQuickItem();
    window.cycleQuickItem = () => engine.cycleQuickItem();
    window.fireFlintlock = () => engine.fireFlintlock();
    window.castSpell = () => engine.castSpell();
    window.respawn = () => engine.respawn();
    window.toggleGuide = () => engine.toggleGuide();

    engine.startLoop();

    // Support ?autostart=1 (and optional ?startX=...&startY=...&startMap=...&unlock=1)
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      engine.startGame(true);
      const rawX = params.get('startX');
      const rawMap = params.get('startMap');
      const parsedMap: MapId | undefined =
        rawMap === 'main' ||
        rawMap === 'watchtower' ||
        rawMap === 'crypt' ||
        rawMap === 'act2_tan_vien' ||
        rawMap === 'act2_tram_thuy' ||
        rawMap === 'act2_bach_dang'
          ? rawMap
          : undefined;
      if (rawX !== null || parsedMap !== undefined) {
        const parsedX = rawX !== null ? Number(rawX) : 220;
        const rawY = params.get('startY');
        const parsedY = rawY !== null ? Number(rawY) : undefined;
        if (Number.isFinite(parsedX)) {
          engine.debugTeleport(
            parsedX,
            parsedY !== undefined && Number.isFinite(parsedY) ? parsedY : undefined,
            params.get('unlock') === '1',
            parsedMap,
          );
        }
      }
    }

    return () => {
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  return (
    <main
      data-phase={hud?.phase ?? 'boot'}
      className="relative w-screen h-screen overflow-hidden bg-[#0b090a] flex items-center justify-center"
    >
      {/* Isolated Pixel-Art Canvas Viewport */}
      <div className="relative w-full h-full flex items-center justify-center bg-[#080607]">
        <canvas
          ref={canvasRef}
          tabIndex={0}
          data-testid="game-canvas"
          aria-label="Huyết Lệ Nam Thiên — Màn chơi 2D Pixel Art"
          className="pixel-canvas w-full h-full object-contain outline-none"
        />
      </div>

      {/* Title Screen Overlay */}
      {hud?.phase === 'title' && (
        <TitleScreen
          saveSummary={hud.saveSummary}
          onContinue={() => window.continueFromSave()}
          onStartNew={() => window.startGame()}
          onResetAct1={() => window.resetAct1(true)}
          onHardReset={() => window.hardResetSave(false)}
        />
      )}

      {/* 2D Cinematic Letterbox Cutscene Overlay (Drawing Huyết Linh Đao from Diêm La Vương) */}
      {hud?.phase === 'cutscene' && hud.cutscene?.active && (
        <div
          className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between"
          data-testid="opening-cutscene"
        >
          {/* Top Black Cinematic Letterbox Bar */}
          <div
            className="w-full bg-[#050304] border-b border-[#3b291c]/80 flex items-center justify-between px-6 transition-[height] duration-150"
            style={{ height: `${Math.max(4, Math.round(hud.cutscene.barProgress * 13))}vh` }}
          >
            <div className="font-display text-xs tracking-[0.26em] text-[#c7a163] uppercase">
              {hud.cutscene.kind === 'act2_sky_fall'
                ? 'HỒI II · BÌA RỪNG TẢN VIÊN'
                : hud.cutscene.kind === 'thuy_tinh_intro'
                  ? 'HỒI II · THỦY CUNG SA ĐỌA'
                  : 'HỒI I · ĐÀI PHÁN XÉT ĐỔ NÁT'}
            </div>
            <button
              type="button"
              onClick={() => engineRef.current?.skipCutscene()}
              className="pointer-events-auto px-3 py-1 bg-[#1b1210]/90 hover:bg-[#331c18] border border-[#8c6438] text-xs font-semibold text-[#f2dfc2] cursor-pointer tracking-wider"
            >
              [Space] Bỏ Qua
            </button>
          </div>

          {/* Center Dramatic Blade-Draw / Sky-Rift / Thủy Tinh Leap Caption */}
          {(hud.cutscene.stage === 'draw_blade' ||
            hud.cutscene.stage === 'sky_rift' ||
            hud.cutscene.stage === 'falling' ||
            hud.cutscene.stage === 'impact' ||
            hud.cutscene.stage === 'thuy_tinh_leap') && (
            <div className="flex-1 flex items-end justify-center pb-8">
              <div
                className={`px-6 py-2 bg-[#14090b]/85 border-y text-center shadow-[0_8px_28px_rgba(0,0,0,0.9)] ${
                  hud.cutscene.kind === 'act2_sky_fall'
                    ? 'border-[#e6b355]'
                    : hud.cutscene.kind === 'thuy_tinh_intro'
                      ? 'border-[#22d3ee]'
                      : 'border-[#c9343e]'
                }`}
              >
                <div
                  className={`font-display font-bold text-sm md:text-base tracking-[0.24em] ${
                    hud.cutscene.kind === 'act2_sky_fall'
                      ? 'text-[#ffe49e]'
                      : hud.cutscene.kind === 'thuy_tinh_intro'
                        ? 'text-[#a5f3fc]'
                        : 'text-[#ff8787]'
                  }`}
                >
                  {hud.cutscene.stage === 'draw_blade'
                    ? 'HUYẾT LINH ĐAO THỨC TỈNH'
                    : hud.cutscene.stage === 'sky_rift'
                      ? 'VẾT NỨT THIÊN KHÔNG KHAI MỞ'
                      : hud.cutscene.stage === 'falling'
                        ? 'RỜI CÕI ÂM TI · GIÁNG TRẦN TẢN VIÊN'
                        : hud.cutscene.stage === 'thuy_tinh_leap'
                          ? 'THỦY TINH · THẦN NƯỚC BỊ THA HÓA'
                          : 'ĐẶT CHÂN TỚI BÌA RỪNG TẢN VIÊN'}
                </div>
              </div>
            </div>
          )}

          {/* Bottom Black Cinematic Letterbox Bar + Typewriter Vietnamese Dialogue */}
          <div
            className="w-full bg-[#050304] border-t border-[#3b291c]/80 flex flex-col items-center justify-center px-6 py-3 transition-[height] duration-150"
            style={{
              minHeight: `${Math.max(5, Math.round(hud.cutscene.barProgress * 16))}vh`,
            }}
          >
            {(hud.cutscene.stage === 'dialogue_1' || hud.cutscene.stage === 'dialogue_2') && (
              <div className="max-w-3xl w-full flex flex-col items-center text-center gap-1.5">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-[1px] w-8 ${
                      hud.cutscene.kind === 'thuy_tinh_intro' ? 'bg-[#0891b2]' : 'bg-[#8c6438]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-display font-bold text-xs tracking-[0.24em] ${
                      hud.cutscene.kind === 'thuy_tinh_intro' ? 'text-[#67e8f9]' : 'text-[#f0be5b]'
                    }`}
                  >
                    {hud.cutscene.speaker}
                  </span>
                  <span
                    className={`h-[1px] w-8 ${
                      hud.cutscene.kind === 'thuy_tinh_intro' ? 'bg-[#0891b2]' : 'bg-[#8c6438]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm sm:text-base md:text-lg text-[#f7ebd9] leading-relaxed font-medium min-h-[2.8rem]">
                  {hud.cutscene.visibleText}
                  {hud.cutscene.visibleText.length < hud.cutscene.fullText.length && (
                    <span className="inline-block w-1.5 h-4 ml-1 bg-[#f0be5b] align-middle animate-pulse" />
                  )}
                </p>
                <div className="flex items-center gap-4 mt-0.5">
                  <button
                    type="button"
                    onClick={() => engineRef.current?.advanceCutscene()}
                    className="pointer-events-auto text-xs font-semibold text-[#f5c762] hover:text-[#ffe49e] tracking-wider cursor-pointer px-3 py-1 border border-[#6e502f] bg-[#1a120e]"
                  >
                    {hud.cutscene.lineIndex + 1 < hud.cutscene.totalLines
                      ? '[E] Tiếp Tục'
                      : hud.cutscene.kind === 'thuy_tinh_intro'
                        ? '[E] Ứng Chiến Thủy Tinh'
                        : '[E] Rút Huyết Linh Đao'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Active Gameplay HUD (hidden during Title, Cutscene, Dying, Shrine, Blacksmith, and Ferryman) */}
      {hud &&
        hud.phase !== 'title' &&
        hud.phase !== 'shrine' &&
        hud.phase !== 'blacksmith' &&
        hud.phase !== 'ferryman' &&
        hud.phase !== 'cutscene' &&
        hud.phase !== 'dying' && (
        <GameHud
          hud={hud}
          onToggleInventory={() => window.toggleInventory()}
          onToggleMute={() => engineRef.current?.toggleMute()}
          onCycleBgmVolume={() => engineRef.current?.cycleBgmVolume()}
          onTogglePause={() => engineRef.current?.togglePause()}
          onAdvanceDialogue={() => engineRef.current?.advanceDialogue()}
          onDismissDialogue={() => engineRef.current?.dismissDialogue()}
          onUseActiveQuickItem={() => window.useActiveQuickItem()}
          onCycleQuickItem={() => window.cycleQuickItem()}
          onFireFlintlock={() => engineRef.current?.fireFlintlock()}
          onCastSpell={() => engineRef.current?.castSpell()}
          onCycleSpell={() => window.cycleSpell()}
        />
      )}

      {/* Bamboo Scroll Inventory & Equipment Modal */}
      {hud?.phase === 'inventory' && (
        <InventoryModal
          inventory={hud.inventory}
          onEquipWeapon={(weaponId) => window.equipWeapon(weaponId)}
          onEquipRanged={(rangedId) => window.equipRangedWeapon(rangedId)}
          onEquipArmor={(armorId) => window.equipArmor(armorId)}
          onEquipRing={(ringId, slotIndex) => window.equipRing(ringId, slotIndex)}
          onUnequipRing={(slotIndex) => window.unequipRing(slotIndex)}
          onEquipSpell={(spellId) => window.equipSpell(spellId)}
          onUnequipSpell={(spellId) => window.unequipSpell(spellId)}
          onConsumeBossAsh={(ashId) => window.consumeBossAsh(ashId)}
          onClose={() => window.toggleInventory()}
        />
      )}

      {/* Lư Hương Chấp Niệm (Bonfire) Control Panel */}
      {hud?.phase === 'shrine' && (
        <ShrineModal
          inventory={hud.inventory}
          activeShrineId={hud.activeShrineId}
          unlockedShrines={hud.unlockedShrines}
          onLevelUpStat={(stat) => window.levelUpStat(stat)}
          onTravel={(locId) => window.travelToShrine(locId)}
          onEquipSpell={(spellId) => window.equipSpell(spellId)}
          onUnequipSpell={(spellId) => window.unequipSpell(spellId)}
          onLockedMagic={() => engineRef.current?.playLockedNotice()}
          onForgeWeapon={(weaponId) => window.forgeWeapon(weaponId)}
          onForgeArmor={(armorId) => window.forgeArmor(armorId)}
          onCraftConsumable={(id) => window.craftConsumable(id)}
          onBrew={(herbs) => window.brewPotion(herbs)}
          onUpgradeGourdCharges={() => window.upgradeGourdCharges()}
          onUpgradeGourdPotency={() => window.upgradeGourdPotency()}
          onResetAct1={() => window.resetAct1(true)}
          onHardReset={() => window.hardResetSave(false)}
          onLeave={() => window.closeShrine()}
        />
      )}

      {/* Lò Rèn Lão Tượng Thần — Đền Tản Viên Blacksmith Modal */}
      {hud?.phase === 'blacksmith' && (
        <BlacksmithModal
          inventory={hud.inventory}
          blacksmithTalked={Boolean(hud.blacksmithTalked)}
          onTalkBlacksmith={() => window.talkToBlacksmith()}
          onForgeWeapon={(weaponId) => window.forgeWeaponAtBlacksmith(weaponId)}
          onForgeArmor={(armorId) => window.forgeArmorAtBlacksmith(armorId)}
          onBuyWeapon={(weaponId) => window.buyWeapon(weaponId)}
          onBuyRangedWeapon={(rangedId) => window.buyRangedWeapon(rangedId)}
          onBuyArmor={(armorId) => window.buyArmor(armorId)}
          onBuyRing={(ringId) => window.buyRing(ringId)}
          onTransmuteBossAsh={(ashId, targetKind) => window.transmuteBossAsh(ashId, targetKind)}
          onHandInEmber={(emberId) => window.handInEmber(emberId)}
          onInfuseWeapon={(weaponId, infusionId) => window.infuseWeapon(weaponId, infusionId)}
          onEquipWeapon={(weaponId) => window.equipWeapon(weaponId)}
          onEquipRanged={(rangedId) => window.equipRangedWeapon(rangedId)}
          onEquipArmor={(armorId) => window.equipArmor(armorId)}
          onEquipSpell={(spellId) => window.equipSpell(spellId)}
          onClose={() => engineRef.current?.closeBlacksmith()}
        />
      )}

      {/* Mạn Thuyền Lão Lái Đò Mù — Bến Đò Sương Mù Merchant Modal */}
      {hud?.phase === 'ferryman' && (
        <FerrymanModal
          inventory={hud.inventory}
          onBuyGood={(goodId) => window.buyFerrymanGoods(goodId)}
          onEquipArmor={(armorId) => window.equipArmor(armorId)}
          onClose={() => engineRef.current?.closeFerryman()}
        />
      )}

      {/* Subtle Toast during Shrine rest, Blacksmith forge, Ferryman trade, or Inventory equip feedback */}
      {(hud?.phase === 'shrine' ||
        hud?.phase === 'inventory' ||
        hud?.phase === 'blacksmith' ||
        hud?.phase === 'ferryman') &&
        hud.toast && (
        <div
          key={hud.toast.id}
          className="fixed top-6 right-8 z-40 pointer-events-none px-4 py-2 bg-[#140f0e]/95 border-y-2 border-[#9e733b] text-right shadow-[0_8px_24px_rgba(0,0,0,0.85)] max-w-sm"
        >
          <div
            className={`font-display font-bold tracking-[0.12em] text-xs md:text-sm ${
              hud.toast.tone === 'crimson'
                ? 'text-[#ff7878]'
                : hud.toast.tone === 'jade'
                  ? 'text-[#9ce0ad]'
                  : hud.toast.tone === 'gold'
                    ? 'text-[#f5c762]'
                    : 'text-[#e8dfd1]'
            }`}
          >
            {hud.toast.title}
          </div>
          {hud.toast.subtitle && (
            <div className="text-[11px] text-[#cfc2b0] mt-0.5">{hud.toast.subtitle}</div>
          )}
        </div>
      )}

      {/* Contextual Illustrated Tutorial Card Modal (shows once per milestone, dismissed with [ESC]) */}
      {hud?.phase === 'tutorial' && hud.activeTutorial && (
        <TutorialCardModal
          tutorialId={hud.activeTutorial}
          onDismiss={() => engineRef.current?.dismissTutorial()}
        />
      )}

      {/* Ancient Sino-Vietnamese (Hán Việt) Poetry Statue Modal before Nam Thiên Môn */}
      {hud?.phase === 'statue' && (
        <PoetryStatueModal onClose={() => engineRef.current?.closeStatueModal()} />
      )}

      {/* Controls & Combat Guide Modal */}
      {hud?.phase === 'guide' && <GuideModal onClose={() => window.toggleGuide()} />}

      {/* Pause Modal */}
      {hud?.phase === 'paused' && (
        <PauseModal
          onResume={() => engineRef.current?.togglePause()}
          onRestart={() => engineRef.current?.fullReset(true)}
          onTitle={() => engineRef.current?.fullReset(false)}
        />
      )}

      {/* Soulslike Slow-Motion Death Banner (auto-respawns at last lit Lư Hương) */}
      {hud?.phase === 'dying' && (
        <DeathBannerOverlay
          alpha={hud.deathBannerAlpha}
          droppedSoulsAmount={hud.droppedSoulsAmount}
        />
      )}

      {/* Defeat / Act 1 Victory Modals */}
      {hud && (hud.phase === 'gameover' || hud.phase === 'victory') && (
        <OutcomeModal
          kind={hud.phase}
          hud={hud}
          onResetAct1={() => window.resetAct1(true)}
          onPrimary={() => {
            if (hud.phase === 'gameover') {
              window.respawn();
            } else {
              window.resetAct1(true);
            }
          }}
          onSecondary={() => {
            if (hud.phase === 'victory') {
              engineRef.current?.startGame(true);
            } else {
              engineRef.current?.fullReset(true);
            }
          }}
        />
      )}

      {/* Smooth Screen Fade-to-Black Transition for Lư Hương Fast-Travel */}
      {hud && hud.teleportFadeAlpha > 0.01 && (
        <div
          className="fixed inset-0 z-50 pointer-events-none bg-[#050304]"
          style={{ opacity: Math.min(1, hud.teleportFadeAlpha) }}
          aria-hidden="true"
        />
      )}
    </main>
  );
}
