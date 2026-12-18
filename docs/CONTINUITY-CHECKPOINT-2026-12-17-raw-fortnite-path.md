# OptimizationMaxxing continuity checkpoint - 2026-12-17 raw Fortnite path

## Scope

Align the Fortnite-facing product guidance with Diggy's dedicated competitive
gaming-rig preference: one raw-performance path focused on maximum refresh,
minimum practical render/input queue, and measured frame-time results. Remove
the user-facing VRR/G-Sync smooth-mode alternative from the Fortnite path.

## Local source changes

- `src/components/FortniteLatencyPlan.tsx`
  - Replaced the three-test/A-B presentation with one raw-performance path.
  - Makes the intended display baseline explicit: maximum refresh, G-Sync/VRR
    off, V-Sync off, and tearing accepted.
  - Clarifies Fortnite Reflex On + Boost, one limiter only, the NVIDIA profile,
    shader cache, CPU/NIC/thermal boundaries, and Match Scan proof.
- `src/components/NvpiManualStepCard.tsx`
  - Replaced the G-Sync-as-an-alternative wording with the raw competitive
    baseline while keeping the monitor OSD limitation explicit.
  - Explains that the shipped NVPI profile now owns the Fortnite-side driver
    request while the monitor OSD/display authorization remains manual.
- `src/components/MonitorFirmwareCard.tsx`
  - Curated Fortnite monitor rows now present G-Sync/FreeSync OFF as the raw
    path instead of an A/B or tear-free alternative.
- `public/nvpi-profiles/fortnite-extreme.nip` and
  `public/nvpi-profiles/fortnite-clean-render.nip`
  - Added three per-game G-SYNC settings: Application Mode Off, Application
    State Force Off, and Application Requested State Force Off. No global
    G-SYNC setting is included.
- `src/lib/driverProfiles.ts`, `src/components/NvpiDownloadsPanel.tsx`,
  `src-tauri/src/nvpi.rs`, `src/lib/powershellVerifiers.ts`, and
  `src/lib/changelog.ts`
  - Synchronized the 12-setting profile metadata, SHA-256, read-back test,
    download copy, and manual-verification limitation.
- `src-tauri/src/nvpi.rs`, `src-tauri/src/lib.rs`, `src/lib/tauri.ts`, and
  `src/components/NvpiManualStepCard.tsx`
  - Added a constrained `Choose NVPI .exe` path for extracted USB/removable
    drive copies. The selected file must exist and be named
    `nvidiaProfileInspector.exe`; the path is persisted for later refresh/apply
    calls and arbitrary executables are rejected.
  - Native NVPI import/restore now pins the child process working directory to
    the executable directory, and quotes managed `.nip` paths so extracted
    copies and Windows paths containing spaces use the same import/read-back
    path as the default install location.
  - The manual card copy now describes the profile as a guided flow and lists
    the 12 settings without duplicated wording.
- Release metadata is synchronized to `0.4.43` in `package.json`, the lockfile,
  `src-tauri/Cargo.toml`, and `src-tauri/tauri.conf.json`. The release note
  calls out the per-game G-SYNC coverage, removable-drive import path, and
  profile verification clarity.
- Existing unrelated dirty files remain untouched:
  `_IF-YOU-LOSE-CLAUDE.txt`, generated Tauri schemas, and the earlier local
  `NvpiManualStepCard.tsx` change was preserved and extended.

## Decisions and boundaries

- No separate Fortnite smooth/VRR mode is exposed in the primary product path.
- The app does not silently change monitor OSD state or claim to prove every
  display's G-Sync/VRR state; the user verifies that one display setting.
- The Fortnite Extreme profile changes the per-game driver-side G-SYNC request
  only. It deliberately does not change NVIDIA's global G-SYNC feature/mode or
  claim to control a monitor's physical OSD.
- NVPI detection now has a user-selected-path fallback for removable drives;
  it still does not scan whole disks or download/install NVPI.
- Asta's safety/read-back policy is unchanged. It still does not force driver
  Ultra Low Latency/CPL, Threaded Optimization Off, shader-cache Off, blanket
  service removal, or security weakening without explicit review.
- This is guidance/source evidence, not proof of improved Fortnite FPS,
  click-to-pixel latency, server ping, or input feel.

## Verification

- `npm run build` passed after the G-SYNC and removable-drive changes: Vite
  production bundle generated successfully with TypeScript clean.
- `npm run audit:catalog` passed after the changes: 108 rows, 0 errors, 0
  warnings.
- `npm run audit:asta-policy` passed after the changes: 0 errors.
- `npm run audit:driver-profiles` passed after the changes: 7 profile hashes
  and structure checks.
- `npm run audit:pinnacle-coverage` passed: all 11 required Fortnite
  capabilities remain represented; external/manual boundaries are reported.
- `npm run test:powershell-contracts` passed: 24 classified actions, 22
  verified and 2 manual.
- `npm run test:bench-stability` passed: 4 benchmark stability checks.
- `rustfmt --check --edition 2021 src-tauri/src/nvpi.rs` passed.
- `cargo test --manifest-path src-tauri/Cargo.toml` passed: 109 tests, 0
  failures.
- `npm run tauri:build` compiled the v0.4.43 frontend, native executable, and
  NSIS installer at `src-tauri/target/release/bundle/nsis/`; the local command
  stopped only at the documented updater-signing boundary because the private
  Tauri signing key is intentionally held by CI.
- GitHub Actions run `50189823116` completed successfully. The public
  `v0.4.43` release is non-draft and non-prerelease and contains the signed
  installer, `.sig`, and `latest.json`; the public updater manifest reports
  version `0.4.43` and points at the signed installer.
- The MaxxTopia release-sync run `50191043546` completed successfully and its
  follow-up Cloudflare Pages deployment `50191145040` completed successfully.
- Tracked shipped PowerShell, batch, and command scripts passed the ASCII-only
  check required by the project instructions.
- A serial targeted native `cargo check` passed after the first-time dependency
  build: `cargo check --manifest-path src-tauri/Cargo.toml --target-dir
  E:\optimizationmaxxing-cargo-target-serial --jobs 1`, exit code 0, completed
  in about 31 minutes. The earlier parallel attempt hit machine resource
  limits; it did not produce an edited-source diagnostic.
- No native Windows apply, reboot, NVPI import, or real Fortnite Match Scan was
  run in this source-only pass.
- The two temporary Cargo caches created for this work,
  `E:\optimizationmaxxing-cargo-target` and
  `E:\optimizationmaxxing-cargo-target-serial`, were removed after release
  verification. They were disposable build outputs; app data, restore state,
  release artifacts, and unrelated dirty files were not removed.

The automated web/catalog/profile results above are current after the local
changes. They still do not prove that a real NVIDIA driver accepts the
per-game G-SYNC values on every driver, or that gameplay improves.

## Release state

- Current local package version is `0.4.43`.
- Commit `7e2c09f` and tag `v0.4.43` are pushed to `origin/main`, and the
  signed release is live at the GitHub release URL. The unrelated dirty
  continuity/backup and generated-schema files remain outside the release
  scope.

## Best next action

Install/update to the live v0.4.43 build on the target gaming PC, then run the
real Windows acceptance gate: use `Choose NVPI .exe` with an authorized
official NVPI extraction (including an E: or USB path), apply the Fortnite
Extreme profile, verify the app reports the expected 12-setting Fortnite
block, restore and verify rollback, reboot, and run a same-scene Fortnite Match
Scan. Do not call the raw path proven until the device/NVPI/gameplay gate is
complete.
