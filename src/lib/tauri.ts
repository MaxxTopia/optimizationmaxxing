/**
 * Typed wrappers around #[tauri::command] handlers in src-tauri/src/lib.rs.
 * Frontend imports from here; do NOT call `invoke` directly elsewhere so we
 * have one place to evolve types as the engine matures.
 *
 * Browser-preview safe: when Tauri isn't present (running under `vite dev`
 * not `tauri dev`), every wrapper throws a clear NotInTauriError instead of
 * the cryptic "Cannot read properties of undefined (reading 'invoke')".
 */
import { invoke as rawInvoke } from '@tauri-apps/api/core'

export class NotInTauriError extends Error {
  constructor() {
    super(
      'Engine call attempted in browser preview. Install the optimizationmaxxing.exe shell to run this.',
    )
    this.name = 'NotInTauriError'
  }
}

export function inTauri(): boolean {
  // @ts-expect-error Tauri injects this at runtime
  return typeof window !== 'undefined' && !!window.__TAURI_INTERNALS__
}

function invoke<T>(cmd: string, args?: Record<string, unknown>): Promise<T> {
  if (!inTauri()) return Promise.reject(new NotInTauriError())
  return rawInvoke<T>(cmd, args)
}

/**
 * Open a URL in the user's system browser. Inside Tauri, `window.open()` is
 * silently no-op'd by the webview unless the URL is allowlisted in
 * tauri.conf.json's CSP — so every external link in the app was visually
 * broken (click = nothing). Plugin-shell's `open()` goes through the OS
 * `ShellExecute`-equivalent path and works for any URL the user could open
 * by hand. In browser preview we fall back to `window.open` so /pricing
 * etc. still demo on maxxtopia.com.
 *
 * Capability `shell:allow-open` already in src-tauri/capabilities/default.json.
 */
export async function openExternal(url: string): Promise<void> {
  if (inTauri()) {
    try {
      const { open } = await import('@tauri-apps/plugin-shell')
      await open(url)
      return
    } catch (e) {
      console.warn('[openExternal] shell.open failed, falling back to window.open:', e)
    }
  }
  window.open(url, '_blank', 'noopener')
}

/** Windows Settings destinations used by the Siege setup guide. Keep this
 * allowlisted: callers choose a named page, never an arbitrary URI. */
export type WindowsSettingsPage =
  | 'display'
  | 'gameMode'
  | 'gameBar'
  | 'gameDvr'
  | 'startupApps'
  | 'ethernet'

const WINDOWS_SETTINGS_URIS: Record<WindowsSettingsPage, string> = {
  display: 'ms-settings:display-advanced',
  gameMode: 'ms-settings:gaming-gamemode',
  gameBar: 'ms-settings:gaming-gamebar',
  gameDvr: 'ms-settings:gaming-gamedvr',
  startupApps: 'ms-settings:startupapps',
  ethernet: 'ms-settings:network-ethernet',
}

export async function openWindowsSettingsPage(page: WindowsSettingsPage): Promise<void> {
  const uri = WINDOWS_SETTINGS_URIS[page]
  if (!uri) throw new Error('Unsupported Windows Settings page.')
  if (inTauri()) {
    const { open } = await import('@tauri-apps/plugin-shell')
    await open(uri)
    return
  }
  window.location.href = uri
}

// ---------- Spec types ----------

export interface CpuInfo {
  vendor: string
  model: string
  marketing: string
  family: number
  modelId: number
  cores: number
  logicalCores: number
  genOrZen: number | null
}

export interface GpuInfo {
  vendor: string
  model: string
  vramMb: number | null
  driverVersion: string | null
  arch: string | null
}

export interface RamInfo {
  totalGb: number
  stickCount: number
  speedMts: number | null
  configuredSpeedMts: number | null
  manufacturer: string | null
  partNumber: string | null
  /** WMI inventory for each installed DIMM; it cannot prove die or headroom. */
  modules?: RamModuleInfo[]
}

export interface RamModuleInfo {
  slot: string
  manufacturer: string | null
  partNumber: string | null
  capacityGb: number
  speedMts: number | null
  configuredSpeedMts: number | null
  formFactor: string | null
  memoryType: string | null
}

export interface OsInfo {
  edition: string
  caption: string
  displayVersion: string
  major: number
  minor: number
  build: number
  ubr: number | null
}

export interface MoboInfo {
  manufacturer: string | null
  product: string | null
  serialNumber: string | null
  biosVendor: string | null
  biosVersion: string | null
  biosReleaseDate: string | null
  biosSerial: string | null
  uuid: string | null
  isLaptop: boolean
}

export interface DiskDrive {
  model: string
  serial: string | null
  sizeGb: number
  interfaceType: string | null
  mediaType: string | null
  busKind: string
}

export interface StorageInfo {
  drives: DiskDrive[]
}

export interface SpecProfile {
  cpu: CpuInfo
  gpu: GpuInfo
  ram: RamInfo
  os: OsInfo
  mobo: MoboInfo
  storage: StorageInfo
  capturedAt: string
}

// ---------- Engine / tweak types ----------

export type Hive = 'hkcu' | 'hklm' | 'hkcr' | 'hku'

export type RegValueType =
  | 'dword'
  | 'qword'
  | 'string'
  | 'expand_string'
  | 'multi_string'
  | 'binary'

export type TweakAction =
  | {
      kind: 'registry_set'
      hive: Hive
      path: string
      name: string
      value_type: RegValueType
      value: number | string | string[] | number[]
    }
  | {
      kind: 'registry_delete'
      hive: Hive
      path: string
      name: string | null
    }
  | {
      kind: 'bcdedit_set'
      /** e.g. "useplatformclock", "hypervisorlaunchtype", "disabledynamictick" */
      name: string
      /** e.g. "no", "off", "yes", "enhanced" */
      value: string
    }
  | {
      kind: 'powershell_script'
      /** Vetted catalog-supplied script body. Always runs as Administrator. */
      apply: string
      /** Inverse script. null = non-revertible. */
      revert: string | null
      /** Read-only catalog verifier. Exit code 0 proves the live state matches. */
      verify?: string
    }
  | {
      kind: 'file_write'
      /** Absolute path. Supports %USERPROFILE% / %APPDATA% / %WINDIR% / etc. */
      path: string
      /** Base64-encoded file contents. */
      contents_b64: string
    }
  | {
      kind: 'display_refresh'
      /** Pipe-separated display-name/description match; empty matches all. */
      device_match: string
      target_hz: number
      fallback_chain: number[]
    }

export type VerificationStatus = 'verified' | 'mismatch' | 'unknown'

export interface VerificationResult {
  status: VerificationStatus
  detail: string
}

export interface TweakPreview {
  kind: string
  requiresAdmin: boolean
  summary: string
  preState: unknown
}

export interface ApplyReceipt {
  receiptId: string
  tweakId: string
  appliedAt: string
  kind: string
  verificationStatus: VerificationStatus
  verificationDetail: string
}

export interface AppliedTweak {
  receiptId: string
  tweakId: string
  appliedAt: string
  status: string
  kind: string
  verificationStatus: VerificationStatus
  verificationDetail: string
}

/**
 * The native store keeps one receipt per action so every action has its own
 * captured pre-state. A single catalog tweak can therefore produce several
 * active receipts. Use these helpers for user-facing "tweak" counts so a
 * multi-action row is not accidentally counted as several tweaks.
 */
export function activeTweakIds(rows: AppliedTweak[]): Set<string> {
  return new Set(rows.filter((row) => row.status === 'applied').map((row) => row.tweakId))
}

export function activeTweakCount(rows: AppliedTweak[]): number {
  return activeTweakIds(rows).size
}

export function activeCatalogTweakCount(rows: AppliedTweak[], catalogIds: Iterable<string>): number {
  const knownIds = new Set(catalogIds)
  return [...activeTweakIds(rows)].filter((id) => knownIds.has(id)).length
}

export function activeActionReceiptCount(rows: AppliedTweak[]): number {
  return rows.filter((row) => row.status === 'applied').length
}

export interface BootstrapPayload {
  catalogVersion: string
  appliedTweakIds: string[]
  spec: SpecProfile | null
}

export type RebootValidationStatus =
  | 'idle'
  | 'armed'
  | 'awaiting_reboot'
  | 'verified'
  | 'mismatch'
  | 'unknown'

export interface RebootValidationItem {
  receiptId: string
  tweakId: string
  status: VerificationStatus
  detail: string
  /** Present only when this action matched after the observed Windows reboot. */
  verifiedAt: string | null
}

export interface RebootValidation {
  status: RebootValidationStatus
  armedAt: string | null
  verifiedAt: string | null
  beforeUptimeSecs: number | null
  afterUptimeSecs: number | null
  beforeOsBuild: number | null
  afterOsBuild: number | null
  receiptIds: string[]
  checked: number
  verified: number
  mismatched: number
  unknown: number
  detail: string
  items: RebootValidationItem[]
}

export interface TunePreflight {
  pendingReboot: boolean
  cbsRebootPending: boolean
  updateRebootRequired: boolean
  pendingFileRename: boolean
  windowsUpdateState: string | null
  bitsState: string | null
  osBuild: number | null
  lastAppliedBuild: number | null
  buildChangedSinceLastApply: boolean
  windowsUpdateActive: boolean
  blocksAutoApply: boolean
  detail: string
}

// ---------- Calls ----------

export async function bootstrap(): Promise<BootstrapPayload> {
  return invoke<BootstrapPayload>('bootstrap')
}

export async function detectSpecs(refresh = false): Promise<SpecProfile> {
  return invoke<SpecProfile>('detect_specs', { refresh })
}

export async function previewTweak(action: TweakAction): Promise<TweakPreview> {
  return invoke<TweakPreview>('preview_tweak', { action })
}

/** Read the live state without applying or mutating the catalog action. */
export async function verifyAction(action: TweakAction): Promise<VerificationResult> {
  return invoke<VerificationResult>('verify_action', { action })
}

export async function applyTweak(
  tweakId: string,
  action: TweakAction,
): Promise<ApplyReceipt> {
  return invoke<ApplyReceipt>('apply_tweak', { tweakId, action })
}

export interface BatchItem {
  tweakId: string
  action: TweakAction
}

/** Phase 4c-v1: ONE UAC prompt for the whole batch (HKCU items run unelevated in-process first). */
export async function applyBatch(items: BatchItem[]): Promise<ApplyReceipt[]> {
  return invoke<ApplyReceipt[]>('apply_batch', { items })
}

export interface TransactionItemReport {
  tweakId: string
  actionKind: string
  receiptId: string | null
  verificationStatus: VerificationStatus | null
  detail: string
  attempted: boolean
  applied: boolean
  rolledBack: boolean
}

export interface TransactionReport {
  transactionId: string
  /** committed | failed | rolled_back | partial */
  status: 'committed' | 'failed' | 'rolled_back' | 'partial' | string
  itemCount: number
  attemptedCount: number
  appliedCount: number
  committedCount: number
  verifiedCount: number
  rolledBackCount: number
  errors: string[]
  rollbackErrors: string[]
  items: TransactionItemReport[]
}

/** Apply only reversible, read-back-capable actions and restore their captured
 * pre-state automatically when apply or verification fails. The native side
 * returns a report instead of throwing for a rollback/partial outcome so the
 * UI can show exactly what happened. */
export async function applyTransaction(items: BatchItem[]): Promise<TransactionReport> {
  return invoke<TransactionReport>('apply_transaction', { items })
}

/** Re-apply independent drifted tweaks with per-tweak verification and
 * selective rollback. One stale setting no longer undoes unrelated repairs. */
export async function applyRepairBatch(items: BatchItem[]): Promise<TransactionReport> {
  return invoke<TransactionReport>('apply_repair_batch', { items })
}

/** Asta-only combined lane: one protected apply batch, with verified actions
 * retaining selective rollback and explicit actions remaining manual-review
 * actions when their contracts are incomplete. */
export async function applyAstaBatch(
  transactional: BatchItem[],
  explicit: BatchItem[],
): Promise<TransactionReport> {
  return invoke<TransactionReport>('apply_asta_batch', { transactional, explicit })
}

export async function revertTweak(receiptId: string): Promise<void> {
  return invoke('revert_tweak', { receiptId })
}

/** Revert a selected receipt set under one privileged batch. */
export async function revertBatch(receiptIds: string[]): Promise<RevertAllReport> {
  return invoke<RevertAllReport>('revert_batch', { receiptIds })
}

/** Read a small persisted setting from the SQLite kv store. */
export async function kvGet(key: string): Promise<string | null> {
  return invoke<string | null>('kv_get', { key })
}

/** Write a small persisted setting to the SQLite kv store. */
export async function kvSet(key: string, value: string): Promise<void> {
  return invoke('kv_set', { key, value })
}

/** Enable Windows System Protection on the system drive, clear the 24h
 *  restore-point frequency limit, and create one restore point now (one UAC).
 *  Required for the auto restore-point-before-apply to actually fire on
 *  machines where System Protection is disabled by default. */
export async function enableSystemProtection(): Promise<void> {
  return invoke('enable_system_protection')
}

export interface NvpiStatus {
  available: boolean
  executablePath: string | null
  backupAvailable: boolean
  backupPath: string
  managedProfilePath: string
  profileId: string
  detail: string
}

export interface NvpiOperationResult {
  status: 'applied' | 'restored' | 'notFound' | 'noBackup' | 'failed'
  executablePath: string | null
  backupPath: string | null
  profilePath: string | null
  verified: boolean
  detail: string
}

/** Read-only detection of an already-installed NVIDIA Profile Inspector. */
export async function nvpiStatus(): Promise<NvpiStatus> {
  return invoke<NvpiStatus>('nvpi_status')
}

/** Save a validated NVPI executable path, including an extracted USB copy. */
export async function nvpiSetExecutablePath(path: string): Promise<NvpiStatus> {
  return invoke<NvpiStatus>('nvpi_set_executable_path', { path })
}

/** Apply the app-owned aggressive Fortnite NVPI profile with one UAC boundary. */
export async function applyNvpiFortniteExtreme(): Promise<NvpiOperationResult> {
  return invoke<NvpiOperationResult>('nvpi_apply_fortnite_extreme')
}

/** Restore the customized-profile export captured before the last apply. */
export async function restoreNvpiFortnite(): Promise<NvpiOperationResult> {
  return invoke<NvpiOperationResult>('nvpi_restore_fortnite')
}

export interface RevertAllReport {
  reverted: number
  failedReceiptIds: string[]
  elevatedUsed: boolean
  totalActive: number
}

export async function revertAllApplied(): Promise<RevertAllReport> {
  return invoke<RevertAllReport>('revert_all_applied')
}

export async function listApplied(): Promise<AppliedTweak[]> {
  return invoke<AppliedTweak[]>('list_applied')
}

/** Re-read every active tweak against live Windows state. */
export async function verifyApplied(): Promise<AppliedTweak[]> {
  return invoke<AppliedTweak[]>('verify_applied')
}

/** Read the durable reboot-persistence proof, if one has been armed. */
export async function getRebootValidation(): Promise<RebootValidation> {
  return invoke<RebootValidation>('get_reboot_validation')
}

/** Capture an exact receipt set and the pre-reboot boot marker. */
export async function armRebootValidation(receiptIds?: string[]): Promise<RebootValidation> {
  return invoke<RebootValidation>('arm_reboot_validation', { receiptIds: receiptIds ?? null })
}

/** Verify the armed receipt set only after a real Windows reboot is observed. */
export async function validateRebootPersistence(): Promise<RebootValidation> {
  return invoke<RebootValidation>('validate_reboot_persistence')
}

/** True for the hidden CPU-set watcher launch, which must not navigate the UI. */
export async function isBackgroundMode(): Promise<boolean> {
  return invoke<boolean>('app_background_mode')
}

/** Read-only stability gate for Tune Now. */
export async function getTunePreflight(): Promise<TunePreflight> {
  return invoke<TunePreflight>('get_tune_preflight')
}

export interface PerfSnapshot {
  cpuPercent: number
  ramUsedGb: number
  ramTotalGb: number
  ramPercent: number
  uptimeSecs: number
}

export async function systemMetrics(): Promise<PerfSnapshot> {
  return invoke<PerfSnapshot>('system_metrics')
}

export interface ThermalReading {
  source: string
  celsius: number
}

export interface ThermalSnapshot {
  probes: ThermalReading[]
  disclaimer: string
}

export async function readTemps(): Promise<ThermalSnapshot> {
  return invoke<ThermalSnapshot>('read_temps')
}

export interface DiskFreeRow {
  driveLetter: string
  label: string | null
  sizeGb: number
  freeGb: number
  freePercent: number
}

export async function diskFree(): Promise<DiskFreeRow[]> {
  return invoke<DiskFreeRow[]>('disk_free')
}

export interface MatchScanFinding {
  id: string
  /** 'critical' | 'warn' | 'info' | 'ok' | 'unknown' */
  severity: 'critical' | 'warn' | 'info' | 'ok' | 'unknown'
  title: string
  cause: string
  fix: string
  evidence: string | null
  tweakId: string | null
  /** research guide id (see lib/research.ts) that explains the fix, if any */
  guideId: string | null
}

export interface SessionCaptureMetrics {
  durationS: number
  sensorSamples: number
  frames: number | null
  avgFps: number | null
  low1Fps: number | null
  low01Fps: number | null
  worstFrametimeMs: number | null
  medianFrametimeMs: number | null
  spikes2x: number | null
  presentMode: string | null
  cpuBoundPct: number | null
  gpuBoundPct: number | null
  boundMeasured: boolean
  minCpuEffectiveClockMhz: number | null
  maxCpuEffectiveClockMhz: number | null
  baseCpuClockMhz: number | null
  maxGpuTempC: number | null
  gpuThrottleSamples: number
  minMemoryAvailablePct: number | null
  maxDpcPct: number | null
  avgDpcPct: number | null
  wheaDelta: number | null
  udpReceiveErrorsDelta: number | null
  nicErrorDelta: number | null
}

export interface MatchScanReport {
  headline: string
  findings: MatchScanFinding[]
  checked: number
  notes: string[]
  /** Structured data for the guided before/after test, when this is a session report. */
  capture?: SessionCaptureMetrics | null
}

/** Driver-free preflight scan: surfaces silent config killers (XMP off, mouse
 * accel, power plan, Game DVR…) with a plain-English what's-wrong/cause/fix. */
export async function matchScanPreflight(): Promise<MatchScanReport> {
  return invoke<MatchScanReport>('match_scan_preflight')
}

/** Live contention spot-check: ~1s sample of background apps stealing CPU from
 * the game right now (Defender scans, browser/Discord/RGB/OBS hogs). */
export async function matchScanLive(): Promise<MatchScanReport> {
  return invoke<MatchScanReport>('match_scan_live')
}

/** GPU deep scan: hotspot-vs-edge delta (paste pump-out) + VRAM-junction
 * throttling via the bundled hardware monitor (no UAC). */
export async function matchScanDeepGpu(): Promise<MatchScanReport> {
  return invoke<MatchScanReport>('match_scan_deep_gpu')
}

/** CPU deep scan: hottest core temp + Vcore via the elevated hardware monitor.
 * Triggers a UAC prompt (needs the WinRing0 driver for real CPU sensors). */
export async function matchScanDeepCpu(): Promise<MatchScanReport> {
  return invoke<MatchScanReport>('match_scan_deep_cpu')
}

export interface SessionStatus {
  running: boolean
  elapsedS: number
  samples: number
}

/** Start recording a match. Samples throttle/DPC/memory ~every 2s. */
export async function matchScanSessionStart(): Promise<void> {
  return invoke('match_scan_session_start')
}

/** Stop recording and get the plain-English match verdict. */
export async function matchScanSessionStop(): Promise<MatchScanReport> {
  return invoke<MatchScanReport>('match_scan_session_stop')
}

export async function matchScanSessionStatus(): Promise<SessionStatus> {
  return invoke<SessionStatus>('match_scan_session_status')
}

export async function launchDiskCleanup(): Promise<void> {
  return invoke('launch_disk_cleanup')
}

export async function launchMemtest(): Promise<void> {
  return invoke('launch_memtest')
}

export interface DpcPerCpu {
  name: string
  dpcPercent: number
  interruptPercent: number
}

export interface DpcSnapshot {
  totalDpcPercent: number
  totalInterruptPercent: number
  perCpu: DpcPerCpu[]
  capturedAt: string
}

/** Reads DPC + interrupt-time percentages via WMI. ~50ms.
 *  Use this as a measurable before/after when applying tweaks: save a
 *  baseline, apply, re-snapshot, diff. Healthy gaming rig idle = <1-2%
 *  total DPC; >5% suggests a misbehaving driver. */
export async function dpcSnapshot(): Promise<DpcSnapshot> {
  return invoke<DpcSnapshot>('dpc_snapshot')
}

export interface PingResult {
  label: string
  target: string
  /** Avg/min/max in ms; null if all 4 packets failed. */
  avgMs: number | null
  minMs: number | null
  maxMs: number | null
  /** Packets received out of 4. */
  received: number
}

export async function pingProbe(targets: Array<[string, string]>): Promise<PingResult[]> {
  return invoke<PingResult[]>('ping_probe', { targets })
}

export interface BufferbloatReport {
  idlePingsMs: number[]
  loadedPingsMs: number[]
  idleP50Ms: number | null
  loadedP50Ms: number | null
  /** Loaded p50 minus idle p50, in ms. Higher = worse bufferbloat. */
  deltaMs: number | null
  /** Single-letter grade A/B/C/D/F (or "—" if probe failed). */
  grade: string
  bytesDownloaded: number
  error: string | null
}

export async function bufferbloatProbe(): Promise<BufferbloatReport> {
  return invoke<BufferbloatReport>('bufferbloat_probe')
}

export interface OnuStickReport {
  temperatureC: number | null
  voltageV: number | null
  biasCurrentMa: number | null
  txPowerDbm: number | null
  rxPowerDbm: number | null
  state: string | null
  firmware: string | null
  serial: string | null
  rawJson: string | null
  error: string | null
  fetchMs: number
}

export async function onuStickMetrics(url: string): Promise<OnuStickReport> {
  return invoke<OnuStickReport>('onu_stick_metrics', { url })
}

/**
 * v0.1.77 — auto-discovery. Tries the well-known XGS-PON stick management
 * URLs in parallel via PowerShell ForEach-Object -Parallel. First HTTP-200
 * wins. Returns { url } if found; { url: null } + per-attempt diagnostic
 * if nothing on the user's subnet matches a known stick.
 */
export interface OnuDiscoveryAttempt {
  url: string
  ok: boolean
  elapsedMs: number
  error: string | null
}
export interface OnuDiscoveryResult {
  /** Best-guess stick management URL — null if no candidate responded. */
  url: string | null
  elapsedMs: number
  candidatesTried: number
  attempts: OnuDiscoveryAttempt[]
}
export async function onuDiscoverStick(): Promise<OnuDiscoveryResult> {
  return invoke<OnuDiscoveryResult>('onu_discover_stick')
}

export interface ThermalReading {
  source: string
  celsius: number
}

export interface GpuSnapshot {
  vendor: string
  name: string
  temperatureC: number | null
  utilizationPct: number | null
  powerW: number | null
  clockMhz: number | null
  memoryClockMhz: number | null
  fanPct: number | null
  throttleReasons: string[]
}

export interface CpuClockSnapshot {
  baseMhz: number | null
  currentMhz: number | null
  currentPctOfMax: number | null
  belowMax: boolean
}

export interface LiveThermalsReport {
  capturedAtMs: number
  thermalZones: ThermalReading[]
  gpus: GpuSnapshot[]
  cpuClock: CpuClockSnapshot
  cpuThermalThrottleSuspected: boolean
  gpuThrottleActive: boolean
}

export async function liveThermals(): Promise<LiveThermalsReport> {
  return invoke<LiveThermalsReport>('live_thermals')
}

export interface LhmSensorReading {
  name: string
  kind: string
  value: number | null
  min: number | null
  max: number | null
}

export interface LhmComponent {
  name: string
  kind: string
  sensors: LhmSensorReading[]
}

export interface LhmReport {
  ok: boolean
  elevated: boolean
  lhmVersion: string | null
  components: LhmComponent[]
  error: string | null
}

export async function lhmSensors(): Promise<LhmReport> {
  return invoke<LhmReport>('lhm_sensors')
}

export async function lhmSensorsElevated(): Promise<LhmReport> {
  return invoke<LhmReport>('lhm_sensors_elevated')
}

/** Whether the PawnIO sensor driver is currently installed. */
export async function pawnioStatus(): Promise<boolean> {
  return invoke<boolean>('pawnio_status')
}

/** Uninstall the PawnIO sensor driver (triggers one UAC). Returns a status line. */
export async function pawnioUninstall(): Promise<string> {
  return invoke<string>('pawnio_uninstall')
}

export interface SpdDimm {
  slot: string
  type: string
  dramVendor: string | null
  moduleVendor: string | null
  part: string | null
  serial: string | null
  capacityGb: number | null
  spdRev: string | null
  dieStepping: number | null
}

export interface SpdReport {
  ok: boolean
  busCount: number
  dimms: SpdDimm[]
  error: string | null
}

/** Read each DIMM's SPD for real DRAM manufacturer + die inputs (one UAC — SMBus
 * needs admin; installs PawnIO if missing). */
export async function spdDimms(): Promise<SpdReport> {
  return invoke<SpdReport>('spd_dimms')
}

export async function vipHwid(): Promise<string> {
  return invoke<string>('vip_hwid')
}

export async function vipVerify(code: string): Promise<boolean> {
  return invoke<boolean>('vip_verify', { code })
}

export interface VipClaimResult {
  ok: boolean
  /** 'claimed' / 'idempotent' / 'already-claimed' / 'network-error' / 'malformed' / 'not-found' / 'http-<code>' */
  status: string
  boundHwid: string | null
  error: string | null
  /** Server-authoritative expiry. null/undefined means lifetime. */
  expiresAt?: number | null
  /** Product scope returned by the Worker, when available. */
  scope?: string
}

export async function vipClaimOnline(code: string): Promise<VipClaimResult> {
  return invoke<VipClaimResult>('vip_claim_online', { code })
}

/** Read-only server validation for a previously claimed code. */
export async function vipValidateOnline(code: string): Promise<VipClaimResult> {
  return invoke<VipClaimResult>('vip_validate_online', { code })
}

export interface CpuLatencySample {
  totalNs: number
  iterations: number
  nsPerIter: number
}

export interface PingJitterSample {
  samples: number[]
  p50Ms: number | null
  stddevMs: number | null
  host: string
}

export async function benchCpu(): Promise<CpuLatencySample> {
  return invoke<CpuLatencySample>('bench_cpu')
}

export interface CpuHealthResult {
  cpuBrand: string
  vendor: string
  durationSeconds: number
  workers: number
  iterations: number
  internalErrors: number
  threadPanics: number
  wheaBefore: number | null
  wheaAfter: number | null
  wheaDelta: number | null
  cancelled: boolean
  /** pass = no failure observed; warning = new WHEA; fail = workload failure. */
  status: 'pass' | 'warning' | 'fail' | 'cancelled' | string
  headline: string
  note: string
}

/** Bounded Windows CPU stability screen. This is not a silicon-health
 * diagnosis; it is a simple stop/continue signal before users tune further. */
export async function cpuHealthTest(durationSeconds = 60): Promise<CpuHealthResult> {
  return invoke<CpuHealthResult>('cpu_health_test', { durationSeconds })
}

export async function cpuHealthCancel(): Promise<void> {
  await invoke('cpu_health_cancel')
}

export async function benchPing(host: string, count: number): Promise<PingJitterSample> {
  return invoke<PingJitterSample>('bench_ping', { host, count })
}

export interface RecordingApp {
  name: string
  pid: number
  ramMb: number
}

export interface AuditState {
  recordingApps: RecordingApp[]
  gameDvrState: string
  windowsUpdateState: string
  searchIndexerState: string
}

export async function auditState(): Promise<AuditState> {
  return invoke<AuditState>('audit_state')
}

export interface RamModule {
  slot: string
  manufacturer: string
  partNumber: string
  capacityGb: number
  speedMts: number
  voltageMv: number | null
  formFactor: string
  icType: string
  icCharacter: string
}

export async function ramModules(): Promise<RamModule[]> {
  return invoke<RamModule[]>('ram_modules')
}

export interface PcieLink {
  device: string
  /** Current link width as integer (8 = x8, 16 = x16). */
  currentWidth: number | null
  maxWidth: number | null
  /** Current link speed gen (1-6 mapping to Gen1-Gen6). */
  currentGen: number | null
  maxGen: number | null
}

/** Reads PCIe link width + speed for every Display-class PnP device.
 *  Used to surface "GPU running x8 instead of x16" — a common silent regression
 *  from the wrong slot, a loose card, or PCIe bifurcation misconfig.
 *  Note: at idle, link can drop to lower gen due to ASPM. Correlate with
 *  the PCIe-ASPM-off catalog tweak before flagging regressions. */
export async function pcieLinks(): Promise<PcieLink[]> {
  return invoke<PcieLink[]>('pcie_links')
}

export interface MicrocodeReport {
  cpuBrand: string
  /** Hex-formatted current microcode revision, e.g. "0x0000012B". */
  runningRevision: string | null
  isAffectedFamily: boolean
  minSafeRevision: string | null
  /** "ok" | "outdated" | "unknown" | "not-affected" | "active-degradation" */
  status: string
  note: string
  /** WHEA-Logger event count in System log over last 30 days (null if not
   * queryable). >5 on affected family = active-degradation signal. */
  wheaEvents30d: number | null
}

/** Reads the running microcode revision from
 *  HKLM\HARDWARE\DESCRIPTION\System\CentralProcessor\0\Update Revision and
 *  maps Intel 13/14gen affected models against the 0x12B mitigation floor. */
export async function microcodeReport(): Promise<MicrocodeReport> {
  return invoke<MicrocodeReport>('microcode_report')
}

export interface MonitorInfo {
  /** 3-letter EDID PNP vendor code, e.g. "GSM" for LG. */
  vendorCode: string
  vendorName: string
  model: string
  productCode: string
  serial: string
  manufactureYear: number | null
  manufactureWeek: number | null
  ageYears: number | null
  /** Vendor's firmware / support page URL. null = vendor not mapped. */
  firmwareUrl: string | null
  /** Name of the vendor's display firmware/control tool. null = vendor not mapped. */
  firmwareTool: string | null
}

export interface MonitorReport {
  monitors: MonitorInfo[]
  note: string
}

/** Reads EDID via WmiMonitorID, identifies vendor + model + manufacture
 *  date for each connected display. Maps PNP code → vendor name + firmware
 *  tool / support URL. Windows doesn't expose monitor firmware *version*
 *  through any standard API — this is articleware-with-detection. */
export async function monitorInventory(): Promise<MonitorReport> {
  return invoke<MonitorReport>('monitor_inventory')
}

export interface DriverEntry {
  classLabel: string
  deviceName: string
  vendor: string
  rawVersion: string
  /** User-facing version when we can derive it (NVIDIA today). null otherwise. */
  friendlyVersion: string | null
  /** ISO yyyy-mm-dd, null when WMI returned an unparseable date. */
  driverDate: string | null
  /** Days since the driver date. Purely informational — we do NOT warn based
   *  on age. "Outdated?" is decided by version-compare against the oracle. */
  ageDays: number | null
  /** Short reason if this driver is on the bundled known-bad list. */
  knownBad: string | null
}

export interface DriverHealthReport {
  drivers: DriverEntry[]
  knownBadCount: number
  note: string
}

export interface BiosAudit {
  /** "UEFI" | "Legacy" | "Unknown" */
  biosMode: string | null
  secureBoot: boolean | null
  tpmEnabled: boolean | null
  cpuBrand: string | null
  smtEnabled: boolean | null
  ramSpeedMhz: number | null
  ramConfiguredMhz: number | null
  /** "DDR4" | "DDR5" | "Unknown" */
  ramType: string | null
  /** Compatibility-only field; Windows memory clocks cannot prove this, so currently null. */
  expoXmpActive: boolean | null
  powerPlanGuid: string | null
  powerPlanName: string | null
  /** Board manufacturer from Win32_BaseBoard. */
  moboManufacturer: string | null
  /** Board product/model. */
  moboProduct: string | null
  /** Board revision from Win32_BaseBoard.Version, when reported. */
  moboRevision: string | null
  biosVendor: string | null
  biosVersion: string | null
  /** yyyymmdd. */
  biosReleaseDate: string | null
}

/** Reads Windows-visible firmware and system context. It does not expose all
 *  setup variables; EXPO/XMP, timing, and hidden firmware settings remain
 *  unknown unless separately verified. */
export async function biosAuditProbe(): Promise<BiosAudit> {
  return invoke<BiosAudit>('bios_audit_probe')
}

export interface ScewinIdentity {
  boardManufacturer: string | null
  boardProduct: string | null
  boardRevision: string | null
  biosVersion: string | null
}

export interface ScewinEntry {
  /** Comparison-only key. Never a firmware write token. */
  comparisonKey: string
  question: string
  currentValue: string | null
  defaultValue: string | null
  currentValueSource: 'selected-option' | 'value-field' | 'conflict' | 'not-reported' | string
}

export interface ScewinDump {
  entries: ScewinEntry[]
  omittedSensitiveEntries: number
  identity: ScewinIdentity | null
}

/** Parses a user-selected SCEWIN text export in memory. This accepts text only;
 *  it never launches SCEWIN or writes firmware/NVRAM. */
export async function scewinParseDump(content: string): Promise<ScewinDump> {
  return invoke<ScewinDump>('scewin_parse_dump', { content })
}

export interface NetworkAdapterSettings {
  adapterName: string
  interfaceIndex: number | null
  interfaceGuid: string | null
  pnpDeviceId: string | null
  hardwareInterface: boolean | null
  driverProvider: string | null
  driverVersion: string | null
  driverDate: string | null
  rssEnabled: boolean | null
  rscIpv4Enabled: boolean | null
  rscIpv6Enabled: boolean | null
  lsoIpv4Enabled: boolean | null
  lsoIpv6Enabled: boolean | null
  interruptModeration: string | null
  flowControl: string | null
  energyEfficientEthernet: string | null
  allowComputerToTurnOffDevice: string | null
  speedDuplex: string | null
  jumboPacket: string | null
  receiveBuffers: string | null
  transmitBuffers: string | null
}

export interface NetworkAudit {
  adapterName: string | null
  /** "Ethernet" | "Wifi" | "Other" — bucketed from the WMI media type. */
  mediaType: string | null
  linkSpeedMbps: number | null
  localMac: string | null
  localIpv4: string | null
  gatewayIpv4: string | null
  gatewayMac: string | null
  /** Router brand guessed from gateway MAC OUI. Bundled lookup. */
  gatewayVendor: string | null
  gatewayRttMs: number | null
  publicIpv4: string | null
  /** True if public IP is inside RFC 6598 CGNAT (100.64.0.0/10). */
  cgnat: boolean | null
  /** True if the local subnet is `192.168.11.0/24` — the WAS-110 stick's
   *  default mgmt subnet. False = need a static route to reach the stick. */
  stickSubnetReachable: boolean | null
  /** Read-only advanced-property snapshot for the default-route adapter. */
  adapterSettings: NetworkAdapterSettings[]
}

export interface NetworkTrafficSnapshot {
  capturedAt: string
  adapterName: string | null
  interfaceIndex: number | null
  interfaceGuid: string | null
  pnpDeviceId: string | null
  hardwareInterface: boolean | null
  adapterStatus: string | null
  driverProvider: string | null
  driverVersion: string | null
  driverDate: string | null
  receivedBytes: number | null
  sentBytes: number | null
  receivedPackets: number | null
  sentPackets: number | null
  receivedErrors: number | null
  sentErrors: number | null
  receivedDiscards: number | null
  sentDiscards: number | null
  fortniteRunning: boolean
  fortniteUdpEndpoints: number
}

/** Probes default gateway, adapter, link speed, public IP, CGNAT, and
 *  whether the WAS-110 stick's 192.168.11.x mgmt subnet is reachable from
 *  this rig. Used by the NetworkAuditCard on /diagnostics. */
export async function networkAuditProbe(): Promise<NetworkAudit> {
  return invoke<NetworkAudit>('network_audit_probe')
}

/** Reads active-route adapter counters and Fortnite process/UDP presence.
 * No packet payloads or remote endpoint addresses are collected. */
export async function networkTrafficSnapshot(): Promise<NetworkTrafficSnapshot> {
  return invoke<NetworkTrafficSnapshot>('network_traffic_snapshot')
}

/** Walks Win32_PnPSignedDriver and reports each signed driver's version +
 *  install date, plus a known-bad flag matched against a bundled blocklist.
 *  The "is this outdated?" decision is made client-side by comparing
 *  `friendlyVersion` against `driverOracle()` below — Rust does NOT use
 *  age-based heuristics. */
export async function driverHealth(): Promise<DriverHealthReport> {
  return invoke<DriverHealthReport>('driver_health')
}

export interface DriverOracleSource {
  channel: string
  version: string
  released: string | null
  detailsUrl: string | null
  downloadUrl: string | null
  sizeMb: string | null
  name: string
}

export interface DriverOracleResponse {
  fetchedAt: string
  sources: {
    nvidia: DriverOracleSource | { error: string } | null
    amd: DriverOracleSource | { error: string } | null
    intel_arc: DriverOracleSource | { error: string } | null
  }
  /** live = fetched this session; cache = last known-good local response. */
  source?: 'live' | 'cache'
  stale?: boolean
  cachedAt?: string
}

const DRIVER_ORACLE_URL = 'https://optmaxxing-driver-oracle.maxxtopia.workers.dev/latest'
const DRIVER_ORACLE_CACHE_KEY = 'optmaxxing-driver-oracle-last-known-good-v1'

function isOracleSource(value: unknown): value is DriverOracleSource | { error: string } | null {
  if (value == null) return true
  if (typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  if (typeof record.error === 'string') return true
  return typeof record.name === 'string' && typeof record.version === 'string'
}

function isDriverOracleResponse(value: unknown): value is DriverOracleResponse {
  if (value == null || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  const sources = record.sources
  if (typeof record.fetchedAt !== 'string' || sources == null || typeof sources !== 'object') return false
  const sourceRecord = sources as Record<string, unknown>
  return isOracleSource(sourceRecord.nvidia) && isOracleSource(sourceRecord.amd) && isOracleSource(sourceRecord.intel_arc)
}

function readCachedDriverOracle(): DriverOracleResponse | null {
  if (typeof localStorage === 'undefined') return null
  try {
    const parsed = JSON.parse(localStorage.getItem(DRIVER_ORACLE_CACHE_KEY) || '') as { payload?: unknown; cachedAt?: unknown }
    if (!isDriverOracleResponse(parsed.payload)) return null
    return {
      ...parsed.payload,
      source: 'cache',
      stale: true,
      cachedAt: typeof parsed.cachedAt === 'string' ? parsed.cachedAt : undefined,
    }
  } catch {
    return null
  }
}

/** Fetches the latest known driver versions from our daily-scrape Cloudflare
 *  worker. Network call out of the app — fails gracefully (returns null) if
 *  the user is offline or the worker is sick. The last schema-valid response
 *  is retained locally as a read-only fallback; a missing feed never authorizes
 *  an update or a tweak. See `driver-oracle-worker/`. */
export async function driverOracle(): Promise<DriverOracleResponse | null> {
  try {
    const res = await fetch(DRIVER_ORACLE_URL, { cache: 'no-store' })
    if (!res.ok) return readCachedDriverOracle()
    const payload: unknown = await res.json()
    if (!isDriverOracleResponse(payload)) return readCachedDriverOracle()
    const response: DriverOracleResponse = { ...payload, source: 'live', stale: false }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(DRIVER_ORACLE_CACHE_KEY, JSON.stringify({
        payload,
        cachedAt: new Date().toISOString(),
      }))
    }
    return response
  } catch {
    return readCachedDriverOracle()
  }
}

export interface VbsReport {
  /** 0 = off, 1 = configured but not running, 2 = running. */
  vbsStatus: number
  hvciEnabled: boolean
  hypervisorLaunchtype: string | null
  /** "fully-disabled" | "partial" | "enabled" | "unknown" */
  status: string
  note: string
}

/** Reports on the trio: BCD hypervisorlaunchtype + HVCI registry +
 *  Win32_DeviceGuard runtime status. All three must say "off" for VBS to
 *  truly cost 0%. Anti-cheats may require VBS — surface a warning before
 *  flipping. */
export async function vbsReport(): Promise<VbsReport> {
  return invoke<VbsReport>('vbs_report')
}

export interface ProcessEntry {
  pid: number
  name: string
  ramMb: number
  /** "launcher" | "voice" | "music" | "browser" | "overlay" | "other" */
  category: string
}

export interface SuspendResult {
  pid: number
  ok: boolean
  error: string | null
}

/** Lists currently-running processes that match our curated list of "competing
 *  app" candidates: rival game launchers (Steam, Riot, Epic, EA, Battle.net,
 *  Galaxy, Ubisoft, Xbox, osu, etc.) plus voice (Discord), music (Spotify),
 *  and overlay/recorder processes. Empty array = nothing competing is running. */
export async function listSessionCandidates(): Promise<ProcessEntry[]> {
  return invoke<ProcessEntry[]>('list_session_candidates')
}

/** Suspends each PID (Windows process suspend — no CPU, no IO, but still in RAM).
 *  Per-PID results so the UI can flag protected/dead PIDs individually. */
export async function sessionSuspend(pids: number[]): Promise<SuspendResult[]> {
  return invoke<SuspendResult[]>('session_suspend', { pids })
}

export async function sessionResume(pids: number[]): Promise<SuspendResult[]> {
  return invoke<SuspendResult[]>('session_resume', { pids })
}

// ---------- Crash log ----------

export interface CrashEntry {
  filename: string
  ts: string
  kind: string
  size_bytes: number
}

/** Lists the most-recent ≤20 crash logs from %LOCALAPPDATA%\optmaxxing\crashes\.
 *  Newest first. Empty array if dir is missing or empty. */
export async function crashList(): Promise<CrashEntry[]> {
  return invoke<CrashEntry[]>('crash_list')
}

/** Reads a single crash log by filename (path-traversal-rejected on the Rust side). */
export async function crashRead(filename: string): Promise<string> {
  return invoke<string>('crash_read', { filename })
}

/** Frontend → Rust crash-write. Called by the React error boundary when an
 *  exception escapes. Same on-disk format as Rust panics (different `kind`). */
export async function crashLogFrontend(message: string, stack?: string): Promise<void> {
  return invoke('crash_log_frontend', { message, stack: stack ?? null })
}

// ---------- Telemetry (anonymous opt-in) ----------

export interface TelemetrySettings {
  enabled: boolean
  /** Stable anonymous device id. Generated on first opt-in. */
  device_id: string | null
}

export async function telemetryGet(): Promise<TelemetrySettings> {
  return invoke<TelemetrySettings>('telemetry_get')
}

export async function telemetrySet(enabled: boolean): Promise<TelemetrySettings> {
  return invoke<TelemetrySettings>('telemetry_set', { enabled })
}

/** Fire-and-forget. Silent no-op when telemetry is disabled. Never blocks. */
export async function telemetrySendEvent(
  kind: 'tweak.applied' | 'preset.applied' | 'bench.composite' | 'app.launch',
  payload: Record<string, unknown> = {},
): Promise<void> {
  if (!inTauri()) return
  // Don't await — caller should not block on telemetry, ever.
  invoke('telemetry_send_event', { kind, payload }).catch(() => {})
}

// ---------- Background standby memory cleaner ----------

export interface StandbyStatus {
  /** True if the scheduled task exists. */
  installed: boolean
  /** Last time the task ran successfully (parsed from log file). */
  lastRun: string | null
  /** Last log line (status from the most recent purge). */
  lastStatus: string | null
  /** Path to the log file we read from. */
  logPath: string
}

export async function standbyStatus(): Promise<StandbyStatus> {
  return invoke<StandbyStatus>('standby_status')
}

export async function standbyInstall(intervalMinutes: number): Promise<StandbyStatus> {
  return invoke<StandbyStatus>('standby_install', { intervalMinutes })
}

export async function standbyUninstall(): Promise<StandbyStatus> {
  return invoke<StandbyStatus>('standby_uninstall')
}

export async function standbyRunNow(): Promise<StandbyStatus> {
  return invoke<StandbyStatus>('standby_run_now')
}

/**
 * v0.1.76 — migration check. Tasks installed by v0.1.63-v0.1.73 used a
 * direct `powershell.exe -WindowStyle Hidden` command, which causes a
 * console flash every interval. v0.1.74+ wraps the call in a wscript
 * launcher so there's no flash. This call surfaces whether the existing
 * task needs re-registering.
 *
 * Returns null if no task exists. Otherwise returns { outdated, currentIntervalMinutes }.
 */
export interface StandbyMigrationInfo {
  outdated: boolean
  currentIntervalMinutes: number
  taskToRun: string
}
export async function standbyCheckMigration(): Promise<StandbyMigrationInfo | null> {
  return invoke<StandbyMigrationInfo | null>('standby_check_migration')
}

// ---------- CPU Sets game pinning ----------

export interface CpuSetInfo {
  logicalProcessorCount: number
  cpuSetIds: number[]
  /** Highest Windows EfficiencyClass (Intel P-core CPU Set IDs on hybrid Intel). */
  highPerformanceIds: number[]
  /** Lower Windows EfficiencyClass CPU Set IDs (Intel E-core sets on hybrid Intel). */
  lowerPerformanceIds: number[]
  cpuSets: Array<{
    id: number
    group: number
    logicalProcessorIndex: number
    coreIndex: number
    lastLevelCacheIndex: number
    efficiencyClass: number
  }>
  /** True iff Windows reports more than one EfficiencyClass. */
  isHybrid: boolean
}

export interface PinReport {
  pid: number
  processName: string
  cores: number[]
  /** True only after Windows reports the requested IDs back from the live process. */
  ok: boolean
  verified: boolean
  appliedCores: number[]
  error: string | null
}

export async function cpuSetInfo(): Promise<CpuSetInfo> {
  return invoke<CpuSetInfo>('cpu_set_info')
}

export async function cpuPinForeground(cores: number[]): Promise<PinReport> {
  return invoke<PinReport>('cpu_pin_foreground', { cores })
}

export async function cpuPinPid(pid: number, cores: number[]): Promise<PinReport> {
  return invoke<PinReport>('cpu_pin_pid', { pid, cores })
}

export async function cpuClearPin(pid: number): Promise<PinReport> {
  return invoke<PinReport>('cpu_clear_pin', { pid })
}

// ---------- Auto-pin daemon ----------

export interface AutoPinRule {
  processName: string
  cores: number[]
}

export interface AutoPinConfig {
  enabled: boolean
  pollSeconds: number
  rules: AutoPinRule[]
  startWithWindows: boolean
}

export interface AutoPinPinnedProc {
  pid: number
  processName: string
  cores: number[]
  pinnedAt: string
}

export interface AutoPinStatus {
  running: boolean
  lastPoll: string | null
  pinned: AutoPinPinnedProc[]
  lastError: string | null
  config: AutoPinConfig
}

export async function autoPinStatus(): Promise<AutoPinStatus> {
  return invoke<AutoPinStatus>('auto_pin_status')
}

export async function autoPinGetConfig(): Promise<AutoPinConfig> {
  return invoke<AutoPinConfig>('auto_pin_get_config')
}

export async function autoPinSetConfig(config: AutoPinConfig): Promise<AutoPinConfig> {
  return invoke<AutoPinConfig>('auto_pin_set_config', { config })
}
