import { useCallback, useEffect, useRef, useState } from 'react';
import { BootRecoveryPanel } from './components/AppErrorBoundary';
import { BaoQuyenModal } from './components/BaoQuyenModal';
import { BlacksmithModal } from './components/BlacksmithModal';
import { FerrymanModal } from './components/FerrymanModal';
import { GameHud } from './components/GameHud';
import { InventoryModal } from './components/InventoryModal';
import { MobileControls } from './components/MobileControls';
import { NpcMusicianModal } from './components/NpcMusicianModal';
import {
  DeathBannerOverlay,
  GuideModal,
  MemoryOutcomeModal,
  OutcomeModal,
  PauseModal,
  PoetryStatueModal,
} from './components/Overlays';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ShrineModal } from './components/ShrineModal';
import { TitleScreen } from './components/TitleScreen';
import { TutorialCardModal } from './components/TutorialCardModal';
import { GameEngine } from './game/engine';
import { FerrymanGoodId } from './game/rules';
import { useMobileDetect } from './hooks/useMobileDetect';
import {
  ArmorId,
  BossAshId,
  ConsumableId,
  HerbId,
  HudSnapshot,
  InfusionEmberId,
  MapId,
  MemoryBossId,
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
    confirmSummonCompanion: () => boolean;
    cancelSummonCompanion: () => void;
    startMemoryRematch: (bossId: MemoryBossId) => boolean;
    retryMemoryRematch: () => boolean;
    exitMemoryRematch: (reopenShrine?: boolean) => void;
    dismissPickupBanner: () => void;
  }
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [bootError, setBootError] = useState<string | null>(null);
  const { isMobileDevice, isPortrait } = useMobileDetect();
  const [manualTouchOverride, setManualTouchOverride] = useState<boolean | null>(null);
  const showTouchControls =
    manualTouchOverride !== null ? manualTouchOverride : isMobileDevice;

  const handleMoveAxis = useCallback((dir: -1 | 0 | 1) => {
    engineRef.current?.setVirtualAxis(dir);
  }, []);
  const handleJump = useCallback((pressed: boolean) => {
    engineRef.current?.triggerVirtualJump(pressed);
  }, []);
  const handleAttack = useCallback((pressed: boolean) => {
    engineRef.current?.triggerVirtualAttack(pressed);
  }, []);
  const handleHeavyAttack = useCallback(() => {
    engineRef.current?.triggerVirtualHeavyAttack();
  }, []);
  const handleDeflect = useCallback((pressed: boolean) => {
    engineRef.current?.triggerVirtualDeflect(pressed);
  }, []);
  const handleDash = useCallback(() => {
    engineRef.current?.triggerVirtualDash();
  }, []);
  const handleGrapple = useCallback(() => {
    engineRef.current?.triggerVirtualGrapple();
  }, []);
  const handleInteract = useCallback(() => {
    engineRef.current?.triggerVirtualInteract();
  }, []);
  const handleFireFlintlock = useCallback(() => {
    engineRef.current?.fireFlintlock();
  }, []);
  const handleDrinkGourd = useCallback(() => {
    engineRef.current?.drinkGourd();
  }, []);
  const handleCastSpell = useCallback(() => {
    engineRef.current?.castSpell();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let engine: GameEngine | null = null;
    try {
      engine = new GameEngine(canvas, (snapshot) => {
        setHud(snapshot);
      });
      engineRef.current = engine;

      // Bind mandatory global UI functions on window.* to guarantee zero ReferenceError
      window.startGame = () => engine!.startNewGame();
      window.continueFromSave = () => engine!.continueFromSave();
      window.resetAct1 = (startPlaying = true) => engine!.resetAct1(startPlaying);
      window.hardResetSave = (startPlaying = false) => engine!.hardResetSave(startPlaying);
      window.toggleInventory = () => engine!.toggleInventory();
      window.restAtShrine = (shrineId?: ShrineLocationId) => engine!.restAtShrine(shrineId);
      window.closeShrine = () => engine!.closeShrine();
      window.brewPotion = (selectedHerbs?: HerbId[]) => {
        const herbs = selectedHerbs ?? engine!.getHudSnapshot().inventory.steepedHerbs;
        return engine!.brewPotion(herbs);
      };
      window.upgradeGourdCharges = () => engine!.upgradeGourdCharges();
      window.upgradeGourdPotency = () => engine!.upgradeGourdPotency();
      window.forgeWeapon = (weaponId?: WeaponId) => engine!.forgeWeapon(weaponId);
      window.forgeArmor = (armorId?: ArmorId) => engine!.forgeArmor(armorId);
      window.levelUpStat = (stat: StatKey) => engine!.levelUpStat(stat);
      window.equipWeapon = (weaponId: WeaponId) => engine!.equipWeapon(weaponId);
      window.equipRangedWeapon = (rangedId: RangedWeaponId) => engine!.equipRangedWeapon(rangedId);
      window.buyWeapon = (weaponId: WeaponId) => engine!.buyWeapon(weaponId);
      window.buyRangedWeapon = (rangedId: RangedWeaponId) => engine!.buyRangedWeapon(rangedId);
      window.buyArmor = (armorId: ArmorId) => engine!.buyArmor(armorId);
      window.buyRing = (ringId: RingId) => engine!.buyRing(ringId);
      window.talkToBlacksmith = () => engine!.talkToBlacksmith();
      window.buyFerrymanGoods = (goodId: FerrymanGoodId) => engine!.buyFerrymanGoods(goodId);
      window.equipArmor = (armorId: ArmorId) => engine!.equipArmor(armorId);
      window.equipRing = (ringId: RingId, slotIndex: 0 | 1) => engine!.equipRing(ringId, slotIndex);
      window.unequipRing = (slotIndex: 0 | 1) => engine!.unequipRing(slotIndex);
      window.equipSpell = (spellId: SpellId) => engine!.equipSpell(spellId);
      window.unequipSpell = (spellId: SpellId) => engine!.unequipSpell(spellId);
      window.cycleSpell = () => engine!.cycleSpell();
      window.consumeBossAsh = (ashId: BossAshId) => engine!.consumeBossAsh(ashId);
      window.transmuteBossAsh = (ashId: BossAshId, targetKind: 'weapon' | 'spell') =>
        engine!.transmuteBossAsh(ashId, targetKind);
      window.handInEmber = (emberId: InfusionEmberId) => engine!.handInEmber(emberId);
      window.infuseWeapon = (weaponId: WeaponId, infusionId: WeaponInfusionId) =>
        engine!.infuseWeapon(weaponId, infusionId);
      window.forgeWeaponAtBlacksmith = (weaponId?: WeaponId) =>
        engine!.forgeWeaponAtBlacksmith(weaponId);
      window.forgeArmorAtBlacksmith = (armorId?: ArmorId) =>
        engine!.forgeArmorAtBlacksmith(armorId);
      window.beginAct2SkyFallCutscene = () => engine!.beginAct2SkyFallCutscene();
      window.craftConsumable = (id: ConsumableId) => engine!.craftConsumable(id);
      window.travelToShrine = (locationId: ShrineLocationId) => engine!.travelToShrine(locationId);
      window.useConsumable = (id: ConsumableId) => engine!.useConsumable(id);
      window.useActiveQuickItem = () => engine!.useActiveQuickItem();
      window.cycleQuickItem = () => engine!.cycleQuickItem();
      window.fireFlintlock = () => engine!.fireFlintlock();
      window.castSpell = () => engine!.castSpell();
      window.respawn = () => engine!.respawn();
      window.toggleGuide = () => engine!.toggleGuide();
      window.confirmSummonCompanion = () => engine!.confirmSummonCompanion();
      window.cancelSummonCompanion = () => engine!.cancelSummonCompanion();
      window.startMemoryRematch = (bossId: MemoryBossId) => engine!.startMemoryRematch(bossId);
      window.retryMemoryRematch = () => engine!.retryMemoryRematch();
      window.exitMemoryRematch = (reopenShrine = true) => engine!.exitMemoryRematch(reopenShrine);
      window.dismissPickupBanner = () => engine!.dismissPickupBanner();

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
          rawMap === 'act2_bach_dang' ||
          rawMap === 'act2_thach_cam_dong' ||
          rawMap === 'act2_rung_thieng' ||
          rawMap === 'act2_mo_co' ||
          rawMap === 'act2_dinh_tan_vien' ||
          rawMap === 'act3_thon_nho' ||
          rawMap === 'act3_ngoai_vi'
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
    } catch (err) {
      const msg =
        err instanceof Error
          ? `${err.name}: ${err.message}`
          : 'Không thể khởi động bộ máy trò chơi.';
      setBootError(msg);
      return;
    }

    return () => {
      engine?.destroy();
      engineRef.current = null;
    };
  }, []);

  if (bootError) {
    return <BootRecoveryPanel errorMessage={bootError} />;
  }

  return (
    <main
      data-phase={hud?.phase ?? 'boot'}
      className="relative w-screen h-[100dvh] overflow-hidden bg-[#0b090a] flex items-center justify-center mobile-touch-surface"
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
          isMobileDevice={isMobileDevice}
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
                  : hud.cutscene.kind === 'son_tinh_intro' ||
                      hud.cutscene.kind === 'son_tinh_defeat'
                    ? 'HỒI II · THƯỢNG ĐIỆN TẾ TRỜI'
                    : 'HỒI I · ĐÀI PHÁN XÉT ĐỔ NÁT'}
            </div>
            <button
              type="button"
              onClick={() => engineRef.current?.skipCutscene()}
              className="pointer-events-auto min-h-[40px] px-3.5 py-1.5 bg-[#1b1210]/90 hover:bg-[#331c18] border border-[#8c6438] text-xs font-semibold text-[#f2dfc2] cursor-pointer tracking-wider"
            >
              {isMobileDevice ? 'Bỏ Qua' : '[Space] Bỏ Qua'}
            </button>
          </div>

          {/* Center Dramatic Blade-Draw / Sky-Rift / Boss Caption */}
          {(hud.cutscene.stage === 'draw_blade' ||
            hud.cutscene.stage === 'sky_rift' ||
            hud.cutscene.stage === 'falling' ||
            hud.cutscene.stage === 'impact' ||
            hud.cutscene.stage === 'thuy_tinh_leap' ||
            hud.cutscene.stage === 'st_roar_rise' ||
            hud.cutscene.stage === 'st_dissolve') && (
            <div className="flex-1 flex items-end justify-center pb-8">
              <div
                className={`px-6 py-2 bg-[#14090b]/85 border-y text-center shadow-[0_8px_28px_rgba(0,0,0,0.9)] ${
                  hud.cutscene.kind === 'act2_sky_fall'
                    ? 'border-[#e6b355]'
                    : hud.cutscene.kind === 'thuy_tinh_intro'
                      ? 'border-[#22d3ee]'
                      : hud.cutscene.kind === 'son_tinh_intro'
                        ? 'border-[#a855f7]'
                        : hud.cutscene.kind === 'son_tinh_defeat'
                          ? 'border-[#f5c762]'
                          : 'border-[#c9343e]'
                }`}
              >
                <div
                  className={`font-display font-bold text-sm md:text-base tracking-[0.24em] ${
                    hud.cutscene.kind === 'act2_sky_fall'
                      ? 'text-[#ffe49e]'
                      : hud.cutscene.kind === 'thuy_tinh_intro'
                        ? 'text-[#a5f3fc]'
                        : hud.cutscene.kind === 'son_tinh_intro'
                          ? 'text-[#e9d5ff]'
                          : hud.cutscene.kind === 'son_tinh_defeat'
                            ? 'text-[#fde68a]'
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
                          : hud.cutscene.stage === 'st_roar_rise'
                            ? 'SƠN TINH · TẢN VIÊN SƠN THÁNH HẮC HÓA'
                            : hud.cutscene.stage === 'st_dissolve'
                              ? 'SƠN THÁNH GIẢI THOÁT · HỒI II VIÊN MÃN'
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
            {(hud.cutscene.stage === 'dialogue_1' ||
              hud.cutscene.stage === 'dialogue_2' ||
              hud.cutscene.stage === 'st_kneel_agony' ||
              hud.cutscene.stage === 'st_defeat_lucid') && (
              <div className="max-w-3xl w-full flex flex-col items-center text-center gap-1.5">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-[1px] w-8 ${
                      hud.cutscene.kind === 'thuy_tinh_intro'
                        ? 'bg-[#0891b2]'
                        : hud.cutscene.kind === 'son_tinh_intro'
                          ? 'bg-[#9333ea]'
                          : 'bg-[#8c6438]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-display font-bold text-xs tracking-[0.24em] ${
                      hud.cutscene.kind === 'thuy_tinh_intro'
                        ? 'text-[#67e8f9]'
                        : hud.cutscene.kind === 'son_tinh_intro'
                          ? 'text-[#d8b4fe]'
                          : 'text-[#f0be5b]'
                    }`}
                  >
                    {hud.cutscene.speaker}
                  </span>
                  <span
                    className={`h-[1px] w-8 ${
                      hud.cutscene.kind === 'thuy_tinh_intro'
                        ? 'bg-[#0891b2]'
                        : hud.cutscene.kind === 'son_tinh_intro'
                          ? 'bg-[#9333ea]'
                          : 'bg-[#8c6438]'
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
                    className="pointer-events-auto min-h-[40px] text-xs font-semibold text-[#f5c762] hover:text-[#ffe49e] tracking-wider cursor-pointer px-4 py-1.5 border border-[#6e502f] bg-[#1a120e]"
                  >
                    {hud.cutscene.lineIndex + 1 < hud.cutscene.totalLines
                      ? isMobileDevice
                        ? 'Tiếp Tục'
                        : '[E] Tiếp Tục'
                      : hud.cutscene.kind === 'thuy_tinh_intro'
                        ? isMobileDevice
                          ? 'Ứng Chiến Thủy Tinh'
                          : '[E] Ứng Chiến Thủy Tinh'
                        : hud.cutscene.kind === 'son_tinh_intro'
                          ? isMobileDevice
                            ? 'Ứng Chiến Sơn Tinh'
                            : '[E] Ứng Chiến Sơn Tinh'
                          : hud.cutscene.kind === 'son_tinh_defeat'
                            ? isMobileDevice
                              ? 'Tiễn Sơn Thánh Quy Chân'
                              : '[E] Tiễn Sơn Thánh Quy Chân'
                            : isMobileDevice
                              ? 'Rút Huyết Linh Đao'
                              : '[E] Rút Huyết Linh Đao'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Active Gameplay HUD (hidden during Title, Cutscene, Dying, Shrine, Blacksmith, Ferryman, Musician, and Bảo Quyên) */}
      {hud &&
        hud.phase !== 'title' &&
        hud.phase !== 'shrine' &&
        hud.phase !== 'blacksmith' &&
        hud.phase !== 'ferryman' &&
        hud.phase !== 'musician' &&
        hud.phase !== 'bao_quyen' &&
        hud.phase !== 'cutscene' &&
        hud.phase !== 'dying' && (
        <GameHud
          hud={hud}
          isMobileDevice={isMobileDevice}
          showTouchControls={showTouchControls}
          onToggleTouchControls={() =>
            setManualTouchOverride((prev) => !(prev !== null ? prev : isMobileDevice))
          }
          onToggleInventory={() => window.toggleInventory()}
          onToggleMute={() => engineRef.current?.toggleMute()}
          onCycleBgmVolume={() => engineRef.current?.cycleBgmVolume()}
          onTogglePause={() => engineRef.current?.togglePause()}
          onAdvanceDialogue={() => engineRef.current?.advanceDialogue()}
          onDismissDialogue={() => engineRef.current?.dismissDialogue()}
          onSelectDialogueChoice={(choiceId) => engineRef.current?.selectDialogueChoice(choiceId)}
          onDrinkGourd={() => engineRef.current?.drinkGourd()}
          onUseActiveQuickItem={() => window.useActiveQuickItem()}
          onCycleQuickItem={() => window.cycleQuickItem()}
          onFireFlintlock={() => engineRef.current?.fireFlintlock()}
          onCastSpell={() => engineRef.current?.castSpell()}
          onCycleSpell={() => window.cycleSpell()}
          onExitMemoryRematch={() => engineRef.current?.exitMemoryRematch(false)}
          onDismissPickupBanner={() => engineRef.current?.dismissPickupBanner()}
        />
      )}

      {/* High-Contrast Multi-Touch Virtual Controls (Auto-hidden 100% on Desktop unless manually toggled) */}
      {showTouchControls && hud?.phase === 'playing' && (
        <MobileControls
          visible={showTouchControls}
          hud={hud}
          onMoveAxis={handleMoveAxis}
          onJump={handleJump}
          onAttack={handleAttack}
          onHeavyAttack={handleHeavyAttack}
          onDeflect={handleDeflect}
          onDash={handleDash}
          onGrapple={handleGrapple}
          onInteract={handleInteract}
          onFireFlintlock={handleFireFlintlock}
          onDrinkGourd={handleDrinkGourd}
          onCastSpell={handleCastSpell}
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
          hasNgocBoiTranSon={Boolean(hud.z4HasNgocBoiTranSon)}
          hasKhacMinhRelics={Boolean(hud.z4HasKhacMinhRelics && hud.z4BaoQuyenState !== 'completed')}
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
          onUpgradeSpellSlot={() => engineRef.current?.upgradeSpellSlotWithRelic() ?? false}
          onLockedMagic={() => engineRef.current?.playLockedNotice()}
          onForgeWeapon={(weaponId) => window.forgeWeapon(weaponId)}
          onForgeArmor={(armorId) => window.forgeArmor(armorId)}
          onCraftConsumable={(id) => window.craftConsumable(id)}
          onBrew={(herbs) => window.brewPotion(herbs)}
          onUpgradeGourdCharges={() => window.upgradeGourdCharges()}
          onUpgradeGourdPotency={() => window.upgradeGourdPotency()}
          defeatedBosses={{
            manh_ba: Boolean(hud.manhBaDefeated),
            huyet_ma: Boolean(hud.huyetMaDefeated),
            nguu_dau_ma_dien: Boolean(hud.duoBossDefeated),
            tran_hac_thuy: Boolean(hud.tranHacThuyDefeated),
            thuy_tinh: Boolean(hud.thuyTinhDefeated),
            mac_thanh_am: Boolean(hud.macThanhAmDefeated),
            chu_xich_viem: Boolean(hud.chuXichViemDefeated),
            ly_thiet_y: Boolean(hud.lyThietYDefeated),
            moc_vuong: Boolean(hud.mocVuongDefeated),
            hac_thach_dai_tuong: Boolean(
              hud.worldState?.defeatedBosses.includes('hac_thach_dai_tuong'),
            ),
            son_tinh: Boolean(
              hud.worldState?.defeatedBosses.includes('son_tinh') ||
                hud.worldState?.storyFlags?.act2_son_tinh_cleared,
            ),
            doi_truong_hoa_mai: Boolean(
              hud.worldState?.defeatedBosses.includes('doi_truong_hoa_mai'),
            ),
            thiet_giap_thu_thanh: Boolean(
              hud.worldState?.defeatedBosses.includes('thiet_giap_thu_thanh'),
            ),
          }}
          onStartMemoryRematch={(bossId) => window.startMemoryRematch(bossId)}
          onHardReset={() => window.hardResetSave(false)}
          onLeave={() => window.closeShrine()}
        />
      )}

      {/* Lò Rèn Lão Tượng Thần — Đền Tản Viên Blacksmith Modal */}
      {hud?.phase === 'blacksmith' && (
        <BlacksmithModal
          inventory={hud.inventory}
          blacksmithTalked={Boolean(hud.blacksmithTalked)}
          worldState={hud.worldState}
          onStartDialogue={() => engineRef.current?.startBlacksmithDialogue()}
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
          worldState={hud.worldState}
          onBuyGood={(goodId) => window.buyFerrymanGoods(goodId)}
          onEquipArmor={(armorId) => window.equipArmor(armorId)}
          onClose={() => engineRef.current?.closeFerryman()}
        />
      )}

      {/* Nhạc Sư Mạc Thanh Âm — Cổ Nhạc Quán & Bí Thuật */}
      {hud?.phase === 'musician' && (
        <NpcMusicianModal
          inventory={hud.inventory}
          jukeboxTrack={hud.jukeboxTrack ?? null}
          worldState={hud.worldState}
          onStartDialogue={() => engineRef.current?.startMusicianDialogue()}
          onBuyGood={(goodId) => engineRef.current?.buyMusicianGoods(goodId) ?? false}
          onSelectTrack={(trackId) => engineRef.current?.selectJukeboxTrack(trackId)}
          onClose={() => engineRef.current?.closeMusician()}
        />
      )}

      {/* Nữ Đạo Sĩ Bảo Quyên — Lò Đan Sa, Ban Phúc, Đạo Phù & Tẩy Tủy Hoán Cốt */}
      {hud?.phase === 'bao_quyen' && (
        <BaoQuyenModal
          inventory={hud.inventory}
          worldState={hud.worldState}
          onStartDialogue={() => engineRef.current?.startBaoQuyenDialogue()}
          onCraftConsumable={(id) => window.craftConsumable(id)}
          onReceiveBlessing={() => engineRef.current?.receiveBaoQuyenBlessing()}
          onEquipSpell={(spellId) => window.equipSpell(spellId)}
          onRespecAttributes={(nextStats) => engineRef.current?.respecAttributes(nextStats) ?? false}
          onBuyRespecPearl={() => engineRef.current?.buyBaoQuyenRespecPearl() ?? false}
          onBuySpellSlotUpgrade={() => engineRef.current?.buyBaoQuyenSpellSlotUpgrade() ?? false}
          onUpgradeSpellSlot={() => engineRef.current?.upgradeSpellSlotWithRelic() ?? false}
          onClose={() => engineRef.current?.closeBaoQuyen()}
        />
      )}

      {/* Khai Ấn Triệu Hồi Trợ Chiến — Solid Obsidian Boss-Summon Confirmation Modal */}
      {hud?.phase === 'summon_confirm' && hud.pendingSummon && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Khai Ấn Triệu Hồi Trợ Chiến"
          className="fixed inset-0 z-40 bg-[#070608]/82 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="max-w-lg w-full bg-[#0e0b10]/95 backdrop-blur-md border-2 border-[#c69a47] ring-1 ring-inset ring-[#6e5226]/80 shadow-[0_18px_52px_rgba(0,0,0,0.96)] px-5 py-4 sm:px-6 sm:py-5 flex flex-col gap-3.5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#4a3926] pb-3">
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <div
                  className="w-9 h-9 shrink-0 flex items-center justify-center bg-[#122621] border border-[#d4a84e] shadow-[0_0_12px_rgba(52,211,153,0.28)]"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                    <path
                      d="M5 19L17 7M14 6l4-1-1 4M19 19L7 7M10 6L6 5l1 4"
                      stroke="#fde68a"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="12" r="2.2" fill="#34d399" stroke="#fef08a" strokeWidth="1" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] tracking-[0.22em] uppercase text-[#6ee7b7] font-display font-semibold">
                    Dấu Triệu Hồi Trợ Chiến
                  </div>
                  <h2 className="font-display font-bold text-base sm:text-lg tracking-[0.06em] text-[#fde68a] leading-snug mt-0.5 break-words">
                    {hud.pendingSummon.name.normalize('NFC')}
                  </h2>
                </div>
              </div>
              <span className="text-[11px] italic text-[#cbb592] bg-[#191314] border border-[#4a3926] px-2.5 py-1 shrink-0 max-w-full">
                {hud.pendingSummon.title.normalize('NFC')}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#e8dcc8] leading-relaxed italic bg-[#151117]/90 border-l-2 border-[#c69a47] px-3.5 py-2.5">
              “{hud.pendingSummon.lore.normalize('NFC')}”
            </p>

            <div className="text-[11px] text-[#cbb696] leading-snug">
              Lưu ý: Triệu hồi đồng hành sẽ khiến sinh lực và sức chống chịu của Trùm gia tăng tương ứng.
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => window.cancelSummonCompanion()}
                className="px-4 py-2 text-xs sm:text-sm font-display tracking-[0.08em] bg-[#1a1418] hover:bg-[#292026] text-[#d6c7b2] border border-[#5e4a38] transition-colors cursor-pointer whitespace-nowrap"
              >
                Rời Đi {!showTouchControls && <span className="text-[#998670] ml-1">[ESC]</span>}
              </button>
              <button
                type="button"
                onClick={() => window.confirmSummonCompanion()}
                className="px-4 py-2 text-xs sm:text-sm font-display font-bold tracking-[0.08em] bg-gradient-to-r from-[#0f4c3a] via-[#156a52] to-[#7c5818] hover:brightness-110 text-[#fef3c7] border border-[#e6be5c] shadow-[0_0_16px_rgba(52,211,153,0.3)] transition-all cursor-pointer whitespace-nowrap"
              >
                Khai Ấn Triệu Hồi {!showTouchControls && <span className="text-[#fde68a] ml-1">[E]</span>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast during Shrine rest, Blacksmith forge, Ferryman trade, Musician, Bảo Quyên, or Inventory equip feedback */}
      {(hud?.phase === 'shrine' ||
        hud?.phase === 'inventory' ||
        hud?.phase === 'blacksmith' ||
        hud?.phase === 'ferryman' ||
        hud?.phase === 'musician' ||
        hud?.phase === 'bao_quyen') &&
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
          isMemoryRematch={Boolean(hud.isMemoryRematch)}
          memoryBossName={hud.memoryBossName}
          onResume={() => engineRef.current?.togglePause()}
          onRetryMemoryRematch={() => engineRef.current?.retryMemoryRematch()}
          onExitMemoryRematch={() => engineRef.current?.exitMemoryRematch(false)}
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

      {/* Ký Ức Chiến (Memory Boss Rematch) Victory / Defeat Modals */}
      {hud && (hud.phase === 'memory_victory' || hud.phase === 'memory_defeat') && (
        <MemoryOutcomeModal
          kind={hud.phase}
          bossName={hud.memoryBossName ?? 'Tái Đấu Trùm'}
          onRetry={() => engineRef.current?.retryMemoryRematch()}
          onReturnToShrine={() => engineRef.current?.exitMemoryRematch(false)}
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

      {/* Clean Landscape-Orientation Prompt on Portrait Mobile Devices */}
      {isMobileDevice && isPortrait && (
        <div
          data-testid="portrait-orientation-prompt"
          role="dialog"
          aria-modal="true"
          aria-label="Yêu cầu xoay ngang màn hình"
          className="fixed inset-0 z-[60] bg-[#0b0809]/96 flex flex-col items-center justify-center p-6 text-center mobile-touch-surface"
        >
          <div className="max-w-sm w-full bamboo-scroll-bg pixel-frame px-6 py-8 border-2 border-[#c49648] flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#1f1510] border-2 border-[#d4a44a] flex items-center justify-center shadow-[0_0_24px_rgba(212,164,74,0.35)]">
              <svg
                viewBox="0 0 24 24"
                className="w-9 h-9 text-[#f5c762]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="6" y="3" width="12" height="18" rx="2" transform="rotate(90 12 12)" />
                <path d="M18 11.5v1" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M4 5.5A8.5 8.5 0 0 1 13.5 3" strokeDasharray="2 2" />
                <path d="M12 1.8l2.2 1.2-1.2 2.2" />
              </svg>
            </div>
            <h2 className="font-display font-bold text-lg tracking-[0.12em] text-[#f5e6cf]">
              XOAY NGANG MÀN HÌNH
            </h2>
            <p className="text-sm text-[#e0d2be] leading-relaxed">
              Vui lòng xoay ngang màn hình điện thoại để trải nghiệm Huyết Lệ Nam Thiên tốt nhất
            </p>
          </div>
        </div>
      )}
      <OfflineIndicator />
    </main>
  );
}
