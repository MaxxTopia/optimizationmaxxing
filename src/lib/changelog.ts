/**
 * Hardcoded changelog. Surfaced via the What's-New modal on first launch
 * after an upgrade. Keep entries short — bullets, not paragraphs. Newest
 * first. The current app version comes from package.json via Vite.
 */

export interface ChangelogEntry {
  version: string
  date: string
  highlights: string[]
}

export const CHANGELOG: ChangelogEntry[] = [
  {
    version: '0.4.43',
    date: '2026-12-17',
    highlights: [
      'FIX **Fortnite NVIDIA profile reliability.** The current 12-setting profiles now include Fortnite-only driver-side G-SYNC off, with app-owned backup, restore, and read-back; monitor OSD control remains explicit.',
      'FIX **NVPI removable-drive imports.** You can select an extracted NVIDIA Profile Inspector executable from USB or E:, and imports now handle working directories and paths containing spaces.',
      'IMPROVE **Verification clarity.** Profile metadata, hashes, UI copy, and manual guidance now agree about exactly what the profile changes and what it cannot prove.',
    ],
  },
  {
    version: '0.4.42',
    date: '2026-11-11',
    highlights: [
      'FIX **Pricing card layout.** The former $115 lifetime price stays in its original position with a diagonal red slash, while the neon-green $55 price appears to its right with the 52% discount badge.',
    ],
  },
  {
    version: '0.4.41',
    date: '2026-11-11',
    highlights: [
      'UPDATE **VIP pricing refresh.** Lifetime VIP is now $55 with the former $115 price shown as a 52% comparison discount; first-Tune offers are Gold $40, Emerald $33, and Diamond $25.',
      'FIX **Aimmaxer is live.** The sidebar now presents Aimmaxer as available without the coming-soon lock.',
    ],
  },
  {
    version: '0.4.40',
    date: '2026-11-07',
    highlights: [
      'NEW **Controlled Fortnite proof flow.** Match Scan now guides users through three baseline captures, Asta plus reboot verification, and three after captures before showing a result.',
      'IMPROVE **Real game evidence.** The comparison reports average FPS, 1% and 0.1% lows, frame-time spikes, DPC, memory, and hardware context without claiming server ping or input latency proof.',
      'IMPROVE **Capture reliability.** Sessions without enough real PresentMon game frames are rejected, and progress survives closing the app so users do not lose their test.',
    ],
  },
  {
    version: '0.4.39',
    date: '2026-11-05',
    highlights: [
      'IMPROVE **Beginner-first Asta flow.** The main path stays one click, while the dashboard and reboot proof now explain active catalog rows, action receipts, and persistence without making users decode the full catalog.',
      'NEW **Siege support coverage.** Rainbow Six Siege is now recognized by game filtering, CPU-set quick setup, and the closed-loop capture workflow.',
      'IMPROVE **Guides and CPU watcher clarity.** Advanced guides are opt-in, research text is easier to scan, and Fortnite CPU Sets can be configured with one recommended setup button.',
    ],
  },
  {
    version: '0.4.38',
    date: '2026-11-01',
    highlights: [
      'IMPROVE **Asta apply flow.** The main action now reads the current PC, selects supported Pinnacle settings, applies them in one guided run, and leaves optional review rows untouched unless chosen.',
      'NEW **Extreme security tradeoffs.** Dedicated test rigs can explicitly review cataloged CPU-mitigation, HVCI, Hyper-V, and SmartScreen changes with warnings, restore receipts, and a separate confirmation.',
      'FIX **Persistence proof scope.** After the final live read-back, Asta arms the active verified receipt set instead of only the tweaks written by the latest run; the reboot card now explains exactly what was checked.',
    ],
  },
  {
    version: '0.4.37',
    date: '2026-10-26',
    highlights: [
      'IMPROVE **Asta evidence quality.** Before/after results now show run-to-run variation and label deltas that fall inside normal measurement noise instead of overstating a host-proxy change.',
      'IMPROVE **Game proof workflow.** Match Scan now explains how to hold the scene, route, cap, driver, power state, and background load constant while comparing FPS, lows, frametime, and Net Debug Stats.',
      'FIX **Update visibility.** Failed update checks now show a retry state instead of looking identical to an already-current app.',
    ],
  },
  {
    version: '0.4.36',
    date: '2026-10-26',
    highlights: [
      'IMPROVE **Pinnacle coverage map.** Asta now shows what is automatic on this exact PC, what is already correct, what needs review, and what remains outside Windows app control.',
      'IMPROVE **CPU Sets guidance.** Fortnite now defaults to all detected Windows CPU Sets, explains IDs such as 56 and efficiency classes, and keeps P-core selection as an explicit A/B test.',
      'TEST **Pinnacle coverage audit.** Release checks now protect the catalog entries for Fortnite priority, input, Game Mode/DVR/HAGS, power, NIC, background apps, and NVIDIA profile guidance.',
    ],
  },
  {
    version: '0.4.35',
    date: '2026-10-26',
    highlights: [
      'NEW **Fortnite Extreme NVIDIA profile.** Apply the aggressive 12-setting driver profile from Tune Now or Asta, including Fortnite-only driver-side G-SYNC off, with an app-owned backup and one-click restore. The monitor OSD remains a separate manual check.',
      'IMPROVE **NVIDIA verification.** The native flow exports before and after import, reads the Fortnite profile block back, and keeps manual import as a fallback when Profile Inspector is not installed.',
      'IMPROVE **Visibility guidance.** Clarified that Fortnite object and item draw distance is controlled in-game, with the FPS tradeoff explained instead of promising a hidden driver tweak.',
    ],
  },
  {
    version: '0.4.34',
    date: '2026-10-21',
    highlights: [
      'IMPROVE **Bundle loading & performance.** Route-level code-splitting and vendor chunking cut initial load size by >68% for faster app launch.',
      'IMPROVE **Tier clarity & code redemption.** Added a global header status pill, a prominent VIP code redemption button on Pricing, and side-by-side Free vs VIP guidance.',
      'IMPROVE **Asta Mode guidance.** Added a 4-step execution guide (Rig Audit → 1-Click Apply → Reboot Check → Game Proof) and streamlined Free Preview guidance.',
      'FIX **Compiler warning cleanup.** Silenced unused bindings and added proper guards in native elevation and bcdedit modules.',
    ],
  },
  {
    version: '0.4.33',
    date: '2026-10-20',
    highlights: [
      'FIX **Asta apply receipts.** Elevated batches now report each command independently, so one failed action cannot make unrelated tweaks look rolled back or hide the real diagnostic.',
      'FIX **Physical NIC targeting.** Ethernet actions and read-back now follow the active physical IPv4/IPv6 route and restore the exact adapter captured before the change.',
    ],
  },
  {
    version: '0.4.32',
    date: '2026-10-19',
    highlights: [
      'IMPROVE **One-click Asta apply.** Asta now reads the live plan and applies supported Pinnacle settings without requiring a manual preview or checkbox-by-checkbox selection.',
      'IMPROVE **Advanced review UX.** Detailed rows are optional and collapsed by default; policy-owned, unsupported, ambiguous, and manual-only actions remain visibly separated from the automatic path.',
    ],
  },
  {
    version: '0.4.31',
    date: '2026-10-19',
    highlights: [
      'IMPROVE **Asta read-back coverage.** Hosts, hibernation, and telemetry-task actions now have explicit live verifiers; audio and NVPI flows remain clearly labeled manual steps instead of appearing verified.',
      'IMPROVE **Audit clarity.** The catalog audit now reports verified, manual, and unclassified PowerShell actions, while NVPI comparisons show exact matches or differences without claiming the driver accepted the profile.',
      'FIX **Asta guidance.** Replaced the old motivational hero copy with concise hardware-aware guidance and a visible manual-review path for anything the app cannot prove live.',
    ],
  },
  {
    version: '0.4.30',
    date: '2026-10-18',
    highlights: [
      'IMPROVE **Pinnacle Asta selection.** The plan now follows the catalog and detected hardware, automatically selecting matching measured/reversible actions plus vetted transaction-backed experimental NIC, power, and input controls.',
      'FIX **Asta policy safety.** Exact read-back/restore contracts and a release audit keep ambiguous, policy-owned, static-file, firmware, security, and unsupported rows outside the automatic lane with clear reasons.',
    ],
  },
  {
    version: '0.4.29',
    date: '2026-10-18',
    highlights: [
      'FIX **Asta verification and recovery.** Applies verified and explicit actions through one native batch, reports per-action read-back, rolls back verified groups after regressions, and records interrupted runs for reconciliation.',
      'IMPROVE **Evidence boundaries.** Reboot proof now includes only current-run actions that remain individually verified after the benchmark; incomplete network evidence cannot be scored as an improvement.',
    ],
  },
  {
    version: '0.4.28',
    date: '2026-10-17',
    highlights: [
      'FIX **Asta copy.** Replaced the motivational manifesto and rotating quotes with concise, performance-focused guidance about hardware-aware settings, immediate read-back, reboot persistence, and benchmark evidence.',
    ],
  },
  {
    version: '0.4.27',
    date: '2026-10-16',
    highlights: [
      'IMPROVE **Shared license validation.** Server-backed codes now revalidate without replaying the one-time claim, preserve the server expiry, and clear access on explicit expiry, revocation, HWID, scope, or reset failures.',
      'IMPROVE **Offline safety.** A short Worker outage keeps a valid server-backed session available for a bounded grace window, while client-clock rollback fails closed instead of extending access.',
      'FIX **Migration compatibility.** Existing local tester codes remain available as explicitly marked legacy-offline access until they are reissued or migrated.',
    ],
  },
  {
    version: '0.4.26',
    date: '2026-10-13',
    highlights: [
      'FIX **CPU-set verification.** Game rules now read the live process assignment back after every write and re-apply when another tool changes it instead of trusting an old success receipt.',
      'FIX **Watcher persistence.** Auto-pin rules are normalized and atomically saved, and the optional Windows sign-in entry is read back after install or removal so reboot state cannot silently drift.',
      'IMPROVE **Watcher clarity.** The UI now labels only read-back-confirmed processes as verified live and explains exactly what the background watcher does after a restart.',
    ],
  },
  {
    version: '0.4.25',
    date: '2026-10-12',
    highlights: [
      'FIX **Asta power-plan read-back.** Hidden core-parking and device-idle settings now use the values Windows actually exposes, with desktop AC-only and laptop AC/DC validation.',
      'FIX **MMAgent repair commands.** Memory Compression and Page Combining now use their explicit PowerShell parameters so elevation does not fail on abbreviated aliases.',
      'IMPROVE **Failure diagnostics.** A failed elevated command now records its real Windows stdout/stderr in the receipt instead of showing only an opaque encoded command.',
    ],
  },
  {
    version: '0.4.24',
    date: '2026-10-12',
    highlights: [
      'FIX **Startup UAC loop.** Read-only audits and launch-time checks no longer elevate one protected row at a time; unreadable protected state stays explicit until the user requests an admin action.',
      'IMPROVE **Asta and Tune Now measurement.** Before/after results now use a median of three host-proxy runs, show progress, arm reboot persistence evidence, and keep live state, reboot state, and gameplay evidence separate.',
      'FIX **Scheduled catch-up prompts.** Tournament Mode batches due reverts and stops retrying after a failed consent or transaction instead of prompting repeatedly.',
    ],
  },
  {
    version: '0.4.23',
    date: '2026-10-10',
    highlights: [
      'FIX **Asta elevation batching.** Protected BCD preflight is shared across the plan, review rows run through the same transaction lanes, and helper consoles stay hidden instead of opening one command window per tweak.',
      'FIX **Nested UAC prompts.** An already-elevated app now reuses its elevated token instead of asking Windows to elevate each helper again. Windows still owns the legitimate consent dialog when the app starts unelevated.',
      'IMPROVE **Rollback receipts.** A verified action that survives an independent mismatch remains committed; only the failing tweak group is restored and reported with its exact next step.',
    ],
  },
  {
    version: '0.4.22',
    date: '2026-10-09',
    highlights: [
      'FIX **Asta protected read-back.** Windows error 5 from QoS/MMAgent and ambiguous BCD reads now retry through one elevated read-back boundary; unknown state remains no-write and rollback receipts identify the repair.',
      'FIX **Desktop PCIe power-plan verification.** Desktop Asta runs validate the AC setting without falsely failing on an unused DC value; laptops still require both AC and DC.',
      'IMPROVE **Asta receipts.** Unsupported capabilities, permission failures, real mismatches, and skipped writes are separated with targeted next steps.',
    ],
  },
  {
    version: '0.4.21',
    date: '2026-10-09',
    highlights: [
      'FIX **Asta first-run and re-apply reliability.** Power-plan, RSS, EEE, USB, and PCIe actions now distinguish unsupported hardware from unreadable state, preserve real rollback causes, and report attempted, committed, verified, and rolled-back counts accurately.',
      'FIX **Asta diagnostics.** A failed read-back no longer makes the whole run look like a mystery failure; the app now identifies the next repair or manual recovery step and keeps independent verified actions separate.',
      'FIX **Sonic theme.** Restored the missing left eye while preserving the original mascot artwork and dimensions.',
    ],
  },
  {
    version: '0.4.20',
    date: '2026-10-09',
    highlights: [
      'FIX **Asta first-run setup and read-back diagnostics.** Safe power-plan and RSS ownership records are created before the verified write, while ambiguous or foreign state stays blocked with a concrete recovery message.',
      'FIX **Fortnite QoS verification.** Asta now checks the effective Fortnite policy and reports local-only, mismatched, unreadable, and permission-denied states separately instead of hiding them behind a generic rollback.',
      'IMPROVE **Fullscreen Alt+Tab guidance.** The Fullscreen Optimizations row now identifies the first rollback check for true-fullscreen black transitions without treating a display-mode change as a performance win.',
    ],
  },
  {
    version: '0.4.19',
    date: '2026-10-07',
    highlights: [
      'FIX **Tune Now and Asta fail closed on stale or ambiguous live state.** Drifted receipts are repaired or reported instead of being silently counted as applied, with selective rollback when verification cannot prove the requested result.',
      'IMPROVE **Fortnite network calibration follows the active adapter.** The measured NIC path now binds apply, read-back, traffic evidence, and rollback to the physical adapter serving the active IPv4 route, and automatically reverts on route, identity, error, discard, or regression changes.',
      'IMPROVE **Competitive setup and CPU-set recovery.** The Battle Royale pack includes the reversible competitive baseline, CPU-set rules can restore native scheduling, and Match Scan labels local UDP/NIC signals without overstating them as Fortnite server loss.',
    ],
  },
  {
    version: '0.4.18',
    date: '2026-10-06',
    highlights: [
      'FIX **Laptop Siege setup no longer forces laptop-sensitive settings.** Automatic refresh changes, HAGS, the experimental background-app policy, and the broad RGB/OEM startup sweep now stay unchanged unless the rig is confirmed as a desktop.',
      'FIX **OEM performance controls stay available.** Laptop fan, boost, MUX, and manufacturer performance-mode apps are no longer caught by the one-click Siege baseline, reducing the chance of a preset silently moving a laptop into a lower-power mode after logon.',
      'IMPROVE **The skip state is explicit.** The preset card and guide explain exactly which laptop settings were deferred and keep the remaining reversible Windows, USB/HID, RSS, and supported network actions available.',
    ],
  },
  {
    version: '0.4.17',
    date: '2026-10-06',
    highlights: [
      'ADD **Siege is now a real two-layer performance pack.** The free preset adds receipt-backed power, USB/HID, background-policy, RGB-autostart, RSS, and exact Ethernet power settings to the Windows baseline.',
      'FIX **Siege setup no longer overstates coverage.** The UI separates settings the app applied and verified from Siege graphics, NVIDIA/shader cache, overlay, advanced NIC, thermal/fan, FPS-cap, and frame-pacing controls that remain guided in their official menus.',
      'FIX **NIC actions preserve the user’s prior state.** RSS and EEE/NIC power changes now keep an ownership stash, verify the targeted adapters, and restore the captured values instead of blindly re-enabling every property.',
      'FIX **Siege compatibility skips are explained.** Laptop users now see that the desktop power-plan clone was intentionally withheld for OEM thermal/battery safety, not reported as a failed tune.',
    ],
  },
  {
    version: '0.4.16',
    date: '2026-10-05',
    highlights: [
      'FIX **Tune Now and Asta repair independently.** A single live-state mismatch no longer makes unrelated verified tweaks appear to have failed; unreadable actions are explained before they are skipped.',
      'IMPROVE **Network and performance setup.** Ethernet guidance, persistence/read-back reporting, power-plan selection, and the 108-tweak catalog are clearer about what is applied, already at target, review-only, or manual.',
      'ADD **Rainbow Six Siege Performance Pack.** A reversible free preset guide covers stable FPS, frame-time/1% lows, input latency, Windows/game settings, NVIDIA setup, networking, and thermal checks without claiming hardware results that were not measured.',
    ],
  },
  {
    version: '0.4.15',
    date: '2026-09-29',
    highlights: [
      'FIX **Tune Now keeps verified tweaks when one live setting drifts.** Automatic tuning now repairs independently instead of rolling back the whole batch after a single verification mismatch.',
      'FIX **TCP ACK/Nagle read-back uses the actual IP-bound adapter profile.** Apply and verification share one selector and the action checks its own registry result before returning.',
      'IMPROVE **PowerShell execution is deterministic.** Elevated actions, file writes, restore points, and read-back use the Windows PowerShell 5.1 executable instead of PATH-dependent resolution.',
    ],
  },
  {
    version: '0.4.14',
    date: '2026-09-28',
    highlights: [
      'FIX **Tune Now tells the truth about coverage.** Active catalog tweaks, legacy receipts, excluded rows, and explicit review actions are now separated so a partial tune cannot look like the whole catalog was applied.',
      'IMPROVE **Network tuning is measurable.** Read back the active Ethernet adapter, run one reversible NIC experiment with before/after latency and DPC probes, and automatically revert a clear regression or unusable result.',
      'IMPROVE **Fortnite scheduling and persistence guidance.** CPU-set IDs, background watcher behavior, power-plan selection, adapter settings, and the lowest-latency decision path explain what changes and what still needs a real Windows test.',
      'FIX **Profile and hardware guidance stays current.** The older platform-aware Upgrade Advisor, current mouse and keyboard research, and concise setup/settings and guide explanations are restored without hiding the limits of proxy evidence.',
    ],
  },
  {
    version: '0.4.13',
    date: '2026-09-25',
    highlights: [
      'IMPROVE **Hardening is clearer and safer.** Re-apply verifies each eligible tweak and reports selective rollback instead of treating drift as a mystery failure; Windows Update and pending-restart states are explained before changes run.',
      'IMPROVE **CPU-set and network guidance.** Windows CPU-set IDs, auto-pin behavior, Ethernet adapter settings, and the Ultimate Performance plan now have straightforward explanations and safer recommendations.',
      'FIX **NVPI imports.** Fortnite profiles now share one profile name, generated imports match the expected format, duplicate-executable warnings are explained, and Valorant no longer includes the service executable.',
      'IMPROVE **Guides, Grind, Hardware, and Upgrade Advisor.** Facts and setup/settings are easier to scan, custom OS and WinRing0 guidance is concise, current mouse and keyboard choices are listed, and Intel-to-AMD upgrades include the motherboard requirement.',
    ],
  },
  {
    version: '0.4.12',
    date: '2026-09-24',
    highlights: [
      'IMPROVE **Background standby cleaner is honest and testable.** The recommendation is to leave recurring cleanup off; users can run a guarded one-shot without installing a task and compare repeatable Fortnite frame-time results before deciding whether to keep it.',
      'FIX **Cleaner checks skip supported active games.** Existing scheduled tasks can be updated to the guarded script; game-process detection is best-effort, not a guarantee.',
    ],
  },
  {
    version: '0.4.11',
    date: '2026-09-24',
    highlights: [
      'IMPROVE **Pinnacle Asta is review-first.** Preview live values for the rig-matched Fortnite catalog, choose the exact rows to apply, and separately confirm higher-risk actions; firmware stays manual.',
      'FIX **Asta checks the reviewed settings again just before applying.** If a selected setting changed during review, it stops and refreshes the read-back so you can review before trying again.',
      'FIX **Persistence reports only what it can prove.** Tune Now and Your Tune no longer guess that Windows Update or another tool caused a mismatch.',
      'IMPROVE **Optimization Lab has a clearer role.** Compare controlled local proxy evidence, with direct paths to Tune Now, Asta, and separate real-Fortnite capture guidance.',
    ],
  },
  {
    version: '0.4.10',
    date: '2026-09-23',
    highlights: [
      'FIX **Tune Now asks for intensity and game context before scanning or applying.** Read-only PowerShell probes no longer flash black console windows in the desktop shell.',
      'FIX **Asta is now a full, rig-aware catalog lane.** Standard actions use verified transactions; higher-risk rows require a second review confirmation, while BIOS/NVRAM/firmware writes remain manual.',
      'IMPROVE **Persistence is checked instead of assumed.** Tune Now makes one bounded repair attempt for safe drift, Diff keeps re-apply explicit, and both Asta and Tune Now expose two-phase reboot proof.',
      'FIX **Confirmation fallback.** A stale desktop dialog capability no longer blocks the safety confirmation with an opaque ACL error.',
      'IMPROVE **Optimization Lab explains its role.** Its ready transaction lane is distinct from guided Tune Now and full-catalog Asta.',
    ],
  },
  {
    version: '0.4.9',
    date: '2026-09-23',
    highlights: [
      'FIX **Asta no longer treats the idle Windows Update service as an active update.** Available or queued updates no longer block activation; only an update currently installing or a Windows-required restart pauses the safety gate.',
      'FIX **NVPI profile integrity metadata now matches the six shipped `.nip` artifacts**, so profile downloads pass the release checksum audit.',
    ],
  },
  {
    version: '0.4.8',
    date: '2026-09-22',
    highlights: [
      'FIX **Tuning now respects real Windows interference.** Tune Now and Asta pause when Windows Update or a pending restart could overwrite settings, and eligible actions use read-back verification with rollback instead of treating a script exit code as proof.',
      'IMPROVE **NVIDIA Profile Inspector setup.** Toolkit now links to the official NVPI release page, explains the manual import/apply flow, and lets you compare an exported profile against the shipped file without silently changing the driver database.',
      'IMPROVE **Fortnite profile lab.** The aggressive performance-render candidate now contains nine documented standard driver controls, with explicit shimmer/rollback warnings and supported in-game guidance for a low-visual competitive setup.',
    ],
  },
  {
    version: '0.4.7',
    date: '2026-09-21',
    highlights: [
      'NEW **Verified transactional tuning.** The lab captures pre-state, reads each eligible action back, and attempts reverse-order rollback with a per-action receipt when a reversible lane fails.',
      'NEW **Rig-aware closed-loop evidence.** Exact board/CPU/SPD guidance and named per-game PresentMon capture contracts keep proxy benchmarks separate from real Fortnite frame-time evidence.',
      'IMPROVE **Profile provenance and recovery.** NVIDIA profiles now carry review/hash/rollback metadata, exported profiles can be diffed read-only, and driver guidance retains a schema-checked last-known-good response offline.',
    ],
  },
  {
    version: '0.4.6',
    date: '2026-09-20',
    highlights: [
      'NEW **Game CPU-set presets.** Try the Intel P-core Fortnite A/B preset or saved per-game auto-pin rules; Windows scheduling remains the baseline, and the app explains how to restore it.',
      'IMPROVE **Recommendations are game- and source-aware.** Choose a game in Upgrade Advisor; Grind results and hardware pricing are dated and linked instead of presented as timeless rankings or guarantees.',
      'IMPROVE **Advanced setup guidance.** NVIDIA profile downloads, the read-only SCEWIN workflow, driver guidance, and ONU timeout explanations now show clearer steps and limits.',
    ],
  },
  {
    version: '0.4.5',
    date: '2026-09-17',
    highlights: [
      'NEW **Tune Now intensity profiles.** Scan-aware Light, Competitive, Aggressive, and Extreme lanes now choose eligible catalog actions, re-check native state, repair drift, and report verified/mismatch/unknown results.',
      'NEW **Reboot persistence proof.** Arm the exact applied receipt set before restarting, then let the app detect the real reboot and read every setting back on startup before calling it persistent.',
      'NEW **VIP Manual Tuning Lab.** Die-gated secondary timing targets and kit-rated voltage worksheets are back for BIOS-only experiments; the app never writes firmware or turns them into automatic actions.',
      'IMPROVE **OS guidance is measurable.** Stock supported Windows 11 is the primary baseline, while X-Lite has a dedicated A/B lab for compatibility, recovery, anti-cheat, and frametime evidence instead of unsupported input-lag promises.',
    ],
  },
  {
    version: '0.4.4',
    date: '2026-08-27',
    highlights: [
      'FIX **Pricing is more focused.** The public page now keeps the Free vs VIP comparison clear without extra promotional panels; the regular lifetime path remains $115.',
    ],
  },
  {
    version: '0.4.3',
    date: '2026-08-24',
    highlights: [
      'IMPROVE **Free users still get a real tuning path.** Pricing now makes the 70-free / 30-VIP split and the measured free subset explicit instead of presenting VIP as the only useful route.',
      'FIX **Fortnite driver guidance is season-aware.** The shipped NVIDIA profile now matches the conservative four-setting app baseline and the guide is refreshed for Chapter 7 Season 4: Override and current driver checks.',
    ],
  },
  {
    version: '0.4.2',
    date: '2026-08-22',
    highlights: [
      'NEW **Tune Now is easier to follow.** Clear status feedback and an easier next step keep the tuning flow simple.',
      'IMPROVE **Tune Now state handling.** The app keeps the flow consistent if you leave and return later.',
    ],
  },
  {
    version: '0.4.1',
    date: '2026-08-22',
    highlights: [
      'NEW **Tuning is easier to trust.** Better presets, clearer experimental warnings, and new CPU Health / OS Comparison checks put the useful signal first. Light theme improvements round out the pass.',
    ],
  },
  {
    version: '0.3.12',
    date: '2026-08-02',
    highlights: [
      'FIX **Windows policy tweaks now elevate automatically.** The Internet-Zone Download Warning tweak no longer fails with access denied on standard-user installs; its locked HKCU policy path is routed through the normal UAC prompt.',
    ],
  },
  {
    version: '0.3.10',
    date: '2026-07-10',
    highlights: [
      'FIX **the suite sidebar collapse/expand orbs.** The "Banish the Menu" tooltip was clipped and half the collapse button\'s click target was cut off (so clicks fell through to the header behind it — the orb "sometimes did nothing"), and the "Unleash the Menu" reopen orb could get stuck behind page chrome. Both orbs now sit above everything and are fully clickable, tooltips included.',
    ],
  },
  {
    version: '0.3.9',
    date: '2026-07-10',
    highlights: [
      'NEW **Fight Capture** — record one real build fight and get the answer to "is it the machine or the game?" in plain English. On Match Scan, hit Start before you queue, get into an actual fight until inputs get eaten, then Stop. It records both streams at once — machine sensors and per-frame timing — and hands you the three numbers that decide where your next month goes.',
      'The three headline reads: **throttle flags** (GPU thermal/power slowdown, decoded by name, plus CPU throttling when the busiest core drops below its base clock under load), the **lowest effective clock under load** (the real clock the working core held — what average FPS never shows), and the **worst single frametime spike** (the one 100 ms frame that eats an edit while the FPS counter looks fine).',
      'Also captured every fight: **UDP + NIC packet loss** (loss deletes inputs, latency only delays them), **present mode** (true Independent-Flip fullscreen vs composed = added input lag), DPC stutter, memory pressure, WHEA instability, and CPU-vs-GPU bound. All driver-free and read-only — no install, no anti-cheat path; frametimes use the bundled PresentMon if a supported game is open.',
      'This folds the whole "install HWiNFO + CapFrameX and read seven numbers by hand" routine into one button inside the app.',
      'Suite sidebar refreshed to match maxxtopia.com — AdBlock-Maxxer, Streammaxxing, Snipemaxxer and Playlistmaxxing added; statuses and rail order now mirror the live site.',
    ],
  },
  {
    version: '0.3.8',
    date: '2026-07-05',
    highlights: [
      'NEW **Real RAM die detection from the SPD chip.** The RAM Advisor can now read your memory\'s SPD directly (one UAC, over the same signed driver the thermal scan uses) to get the *true* DRAM maker + die — instead of guessing from the kit\'s part number. It correctly names the actual silicon (Nanya / SK Hynix / Micron / Samsung), which the old part-number guess often couldn\'t, and feeds it straight into the timing suggestions so "die not identified" nearly disappears.',
      'Honest confidence: DDR5 gets the die confidently (its SPD stores a die field); DDR4 gives the real DRAM vendor + a best-guess die letter (DDR4 SPD doesn\'t store the exact revision — so it\'s a real read, honestly labelled, not a fabricated certainty).',
    ],
  },
  {
    version: '0.3.7',
    date: '2026-07-05',
    highlights: [
      'IMPROVE **Upgrade Advisor now shows the real upgrades even when your rig is already strong.** Instead of a dead-end "you\'re set," it ranks the best CPU / GPU / RAM upgrade for *competitive Fortnite* — bottleneck vs worthwhile vs optional-ceiling — with the best drop-in (fits your board) vs best overall (new platform, cost spelled out). A 14900K now correctly surfaces the 9800X3D as the one real 1%-low gain instead of a lesser i7.',
      'NEW **RAM secondary-timing guidance.** The RAM Advisor now reads your die + speed and suggests a safe starting tRFC + secondary set (the biggest latency win most kits leave loose), with the mandatory stability-test workflow. Read-only — it hands you the numbers for BIOS; it never writes SPD or suggests voltages (that\'s how memory controllers get killed).',
      'NEW **Part-serials panel** on the Profile page — every serial Windows reports for your board, BIOS, drives and system, in one place. Handy for warranty claims and catching a "new" part whose serial says it was refurbished.',
      'FIX **GPU VRAM shows the real value.** Windows\' WMI caps reported VRAM at ~4 GB (a 12 GB card read as 4.0 GB); we now pull the true figure from nvidia-smi for NVIDIA cards.',
      'VIP card on the pricing page refreshed — 100+ tweaks + Match Scan.',
    ],
  },
  {
    version: '0.3.6',
    date: '2026-07-04',
    highlights: [
      'FIX **CPU deep scan now reads temps on rigs where it came back blank.** Switched the sensor engine from the old WinRing0 driver to **PawnIO** — a Microsoft-signed driver that works even with Windows Memory Integrity / the vulnerable-driver blocklist on (the default on Win11), and that reads the Intel package / per-core temperatures WinRing0 returned empty on some chips (e.g. the i9-14900K). It installs itself silently the first time you run a deep scan (one UAC) — no separate download. If Windows asks for a reboot to finish, do that once and the temps come through.',
      'The sensor driver installs **only when you first run a deep scan** (not at app install), and it\'s a demand-start driver — idle when you\'re not scanning, so it won\'t touch your in-game latency or FPS. You can remove it anytime with the new **"Uninstall sensor driver"** control on the Live Thermals card.',
      'Smaller, cleaner sensor bundle (dropped ~14 libraries the reader never used).',
    ],
  },
  {
    version: '0.3.5',
    date: '2026-07-04',
    highlights: [
      'NEW **Upgrade Advisor on your Profile.** It reads your detected rig, finds the one part holding back your Fortnite frames (CPU / GPU / RAM, weighted for competitive play), and gives a platform-aware call: the best drop-in that fits your current board vs the best overall — with the full new-platform cost spelled out, so you never buy a chip that won\'t fit.',
      'FIX **CPU deep scan reads Intel temps more reliably.** The sensor probe now polls twice with a short settle so Intel package / per-core temps populate instead of coming back blank on the first read. (A few Intel rigs still need the newer sensor driver landing in the next version.)',
      'IMPROVE **Grind + Updates pages restyled** — bigger, bolder, higher-contrast text that\'s actually easy to read instead of a wall of grey.',
      'CONTENT **Hardware list refreshed to July 2026** — added the Razer Viper V4 Pro (the current Razer flagship), corrected mouse polling + sensor specs, and re-stamped the pro-tier picks.',
      'UPDATE **VIP is a permanent $115** (down from $180). The launch price is locked in for good — no end date.',
      'Default theme is now Adventure Time.',
    ],
  },
  {
    version: '0.3.4',
    date: '2026-06-27',
    highlights: [
      'FIX **CPU deep scan now actually works.** A quote-escaping bug mangled the elevated probe command on any normal "C:\\Program Files" install, so the scan silently got no sensors and (even with admin granted and antivirus off) always showed "couldn\'t read." The elevated probe now uses -EncodedCommand (base64), which is quote-proof — real core temps + voltage come back.',
      'IMPROVE **Honest, specific failure messages.** When the scan genuinely can\'t read sensors it now tells you *why*: "the admin (UAC) prompt was declined — re-run and click Yes" vs "the WinRing0 driver was blocked (usually antivirus) — add the exclusion," instead of always blaming antivirus.',
    ],
  },
  {
    version: '0.3.3',
    date: '2026-06-27',
    highlights: [
      'BIG content freshness pass — a multi-agent audit checked every perishable guide + the hardware list against live 2026 sources and fixed 50 confirmed-stale items. Highlights below.',
      'CRITICAL **Anti-cheat eligibility brought current.** Fortnite/FNCS now requires **IOMMU** (VT-d / AMD-Vi) on top of TPM 2.0 + Secure Boot (Epic, Feb 2026); CS2 on FACEIT now mandates TPM + Secure Boot for everyone (with IOMMU/VBS by Elo); Warzone/BO7 require TPM + Secure Boot for **all** playlists. The tournament guide + the "Disable HVCI/VBS" tweak\'s CS2 risk tag were corrected so you don\'t follow advice that locks you out.',
      'FIX **Intel 13th/14th-gen degradation guidance added** — the Vcore/Vmin instability saga + the 0x12B microcode fix are now documented (flash latest BIOS, run Intel Default profile).',
      'FIX **Windows version advice de-rotted** — guides recommended 22H2/23H2, both now end-of-life. Updated to Win11 24H2 / 25H2 (and noted Win10\'s Oct 2025 EOL).',
      'FIX **FNCS now explicitly bans hardware macros** (Rules §8.2.1) — the pickup-macro guide was updated so it doesn\'t walk you into a DQ.',
      'FIX **Browser guide** — full uBlock Origin no longer runs on native Chrome (MV2 removed in Chrome 138); now points you to browsers where it still works.',
      'FIX **Hardware list repriced** for the mid-2026 DRAM/NAND shortage (RAM + SSD bands were 2-4x too low), refreshed GPU-driver/mouse/keyboard/monitor picks, and stamped HARDWARE_LAST_VERIFIED to today.',
    ],
  },
  {
    version: '0.3.2',
    date: '2026-06-27',
    highlights: [
      'NEW **One-click fix links in Match Scan.** When a scan can\'t read your sensors, the finding now links straight to the exact guide that fixes it (the antivirus/WinRing0 exclusion) — it opens and scrolls right to it instead of leaving you to hunt the Guides page.',
    ],
  },
  {
    version: '0.3.1',
    date: '2026-06-27',
    highlights: [
      'FIX **Match Scan no longer reports "healthy" when it read nothing.** The CPU and GPU deep scans now say "Couldn\'t read your sensors — state unknown" (with the admin/antivirus fix) instead of falsely showing green when the hardware-monitor driver didn\'t load. Same fix applied to the GPU temps and the match-recorder verdict.',
      'FIX **GPU deep scan stops misreading VRAM as the core hotspot** — a "Memory Junction" sensor was being mistaken for the GPU hotspot, sometimes inventing a fake "paste pump-out" warning. It\'s now correctly read as VRAM-junction throttling.',
      'FIX **Match recorder no longer claims "no throttling" it never measured.** GPU throttle detection is NVIDIA-only; on AMD/Intel rigs the verdict now says it wasn\'t sampled rather than implying your rig was clean. Also fixed a garbage peak-temperature number and a bogus CPU-vs-GPU-bound result when frametime data was incomplete.',
    ],
  },
  {
    version: '0.3.0',
    date: '2026-06-26',
    highlights: [
      'NEW **Match Scan (VIP)** — a read-only scanner that finds the silent things hurting your game and tells you, in plain English, what\'s wrong → what\'s causing it → how to fix it. It never changes a setting on its own.',
      'NEW **Pre-game scan** — ~1 second before you queue, 12 checks for the silent killers: RAM not at XMP/EXPO, monitor stuck below its max refresh, single-channel RAM, GPU on a PCIe x8 link, VBS/Memory Integrity, mouse acceleration, Game DVR, Wi-Fi, a mechanical HDD, and more.',
      'NEW **Live spot-check** — names whatever\'s stealing CPU/GPU from your game *right now* (a Defender scan, a browser, Discord, RGB software).',
      'NEW **GPU + CPU deep scans** — the temps your normal monitor hides: GPU hotspot-vs-edge (paste pump-out), VRAM-junction throttling, and CPU core temp/voltage.',
      'NEW **Match recorder** — Start before you queue, play, Stop for a verdict: did you thermal-throttle, stutter (DPC), run out of RAM, or destabilize — plus real frametimes (1% / 0.1% lows) and **whether you were CPU- or GPU-bound**, so you never buy the wrong upgrade. (Frametime capture uses Intel PresentMon — read-only, anti-cheat-safe.)',
      'NEW guide **"Where your next margin is"** — the honest order of what to fix after a clean scan: settings → your own mechanics → hardware (last).',
    ],
  },
  {
    version: '0.2.13',
    date: '2026-06-26',
    highlights: [
      'NEW **Evidence badges on every tweak.** Each tweak now shows how much it *actually* moves input latency — **measured** (real, documented win), **mechanism** (real but marginal), **situational** (only on certain rigs / conditional fix), or **cosmetic** (privacy/tidiness, ~0 FPS effect). The app shows its work, including which tweaks are honestly just cleanup.',
      'REMOVED **3 placebo/harmful tweaks.** The HID "queue-size" tweaks were mildly *harmful* (a smaller input queue doesn\'t cut latency — it drops inputs under burst); exception-chain-validation and checksum-offload were security/CPU costs for zero measured gain. Gone.',
      'FIX **CS2 autoexec shipped a dead CS:GO netcode block** (`cl_interp`/`cl_cmdrate`/`cl_updaterate`) — non-functional in sub-tick CS2. Removed; the real cvars (raw input, rate, mat_queue_mode, snd_mixahead) stay.',
      'FIX **Fortnite** — corrected the "fullscreen-windowed" mislabel (FullscreenMode=0 is true Fullscreen) and added a note that in-game **Performance Mode** is the biggest FPS lever.',
      'NEW **Audio: match output sample rate (48 kHz)** — stops Windows resampling game audio, tightening footstep/positional cue timing. Companion to the voice-chat ducking tweak.',
      'CHANGE **Presets rebuilt around measured wins.** Esports/BR/Network/Asta dropped the folklore (MMCSS GPU-priority, SystemResponsiveness, PrioritySeparation, flow-control) and swapped in the tweaks that actually move latency/frametime.',
    ],
  },
  {
    version: '0.2.12',
    date: '2026-06-25',
    highlights: [
      'FIX **A tweak that did nothing now works.** "Disable Win11 Optimizations for Windowed Games" was writing an unrecognized value, so it never actually applied. Fixed the value — and reframed it as a conditional stutter-fix (on Win11 24H2 this layer is the low-latency path, so only disable it if you see stutter).',
      'FIX **Game Mode is no longer secretly disabled.** "Disable Game DVR & Game Bar" was also switching off Windows Game Mode, which our own research says to keep ON (it helps 1% lows). It now only kills the background recording, as the name says.',
      'CHANGE **De-recommended two timer tweaks** (Disable HPET + BCD useplatformclock). Modern Windows already runs on the invariant TSC, so these gave no real gain — and disabling HPET can cause clock drift that some anti-cheats read as a speedhack. Removed from the Frame Pacing preset; still reversible if you want to test them.',
      'NEW **Stop game audio ducking on voice chat.** Windows drops all other sound by 80% whenever it detects voice activity (Discord, in-game comms) — burying footsteps mid-fight. New free tweak sets it to "do nothing" so your game audio stays full while you talk.',
      'CONTENT **Pro + hardware data refresh** — corrected Clix (XSET), Th0masHD (Virtus.pro Jan 2026 + real credentials), Veno\'s current rig, the GPX/Viper mouse attributions, and added Razer Viper V3 Pro to the ladder.',
      'CONTENT **Guide currency** — honest NIC-tuning caveats, and a 2026 note that the NVIDIA App (not GeForce Experience) is now the official driver software.',
    ],
  },
  {
    version: '0.2.11',
    date: '2026-06-21',
    highlights: [
      'FIX **Sidebar sounds now fire instantly on click.** The DMC menu sample had ~0.3s of silence baked into the front, so both open and close played a beat after you clicked (worse on close, whose slower pitch stretched it further). Trimmed the dead air — the sound now lands on the click.',
    ],
  },
  {
    version: '0.2.10',
    date: '2026-06-21',
    highlights: [
      'POLISH **Sidebar orb sounds are now clearly distinct** — opening (Unleash) plays the full, bright DMC menu tone; closing (Banish) plays it pitched down and low-passed so it sounds like the menu powering down, not just a quieter copy. Same DMC identity as maxxtopia.com, now routed through Web Audio so the two are unmistakable.',
    ],
  },
  {
    version: '0.2.9',
    date: '2026-06-21',
    highlights: [
      'NEW tweak **Fortnite: generate NVIDIA Profile Inspector profile (.nip)** (NVIDIA-only) — writes a verified per-game driver profile (Prefer Maximum Performance, Texture Filtering High Performance, V-Sync Force Off, Max Pre-Rendered Frames defer-to-app) and opens the folder for a one-click import in NVPI. We generate the profile but **never write to the driver database ourselves** — so nothing here can break your driver. SettingIDs verified against the NVPI source + a real export. Catalog now 102 tweaks.',
      'FIX **Honesty pass on AMD X3D + auto-pin advice.** The old guidance told single-CCD X3D owners (5800X3D / 7800X3D / 9800X3D) to "pin to CCD0" — that\'s **placebo**: there\'s only one CCD and it already holds the V-Cache, so the game always runs on the cache cores. Corrected in both the CPU-features guide and the in-app auto-pin panel. Dual-CCD (7950X3D / 9950X3D) now points at the correct native stack (CPPC=Driver + 3D V-Cache Optimizer driver + Game Bar). Added an honest anti-cheat note: prefer pinning the launcher over the game process, and treat auto-pin as a power-user fallback.',
      'UPDATED **Intel APO guide** — Fortnite is now on Intel\'s official APO-supported list (14th-gen K / Core Ultra 200S). Free native FPS most people never enable; added the EAC/24H2 "stay fully updated" caveat.',
    ],
  },
  {
    version: '0.2.8',
    date: '2026-06-21',
    highlights: [
      'NEW **suite-rail noise effect** — the left maxxer rail now carries the same animated electric-static + tactical-grid texture as the dropmaxxer map, so the app reads as one product family. Purely cosmetic, respects reduced-motion.',
      'NEW tweak **Disable Energy Efficient Ethernet + NIC power-save** — turns off EEE / Green Ethernet and the "let Windows turn off this device" power setting on every active NIC. This is the *one* network change with a real, reproducible win for a competitive UDP game flow: it kills the PHY wake-up micro-stalls behind random "lag spikes on a perfect line." Catalog now 101 tweaks. (The rest of NIC registry tuning stays out — it\'s placebo when your ping is route-dominated.)',
      'UPDATED **Fortnite pro-settings guide (T1 2026 pass)** — Performance Mode is now **DirectX 12** (patch 37.00, Epic\'s own #1 competitive setting); added the exact **G-Sync / V-Sync / FPS-cap matrix** for 240 Hz+ (lowest-latency = G-Sync OFF + V-Sync OFF + Reflex On+Boost), a **1000 Hz vs 8000 Hz polling** myth-buster (8K is a net negative in CPU-bound endgame), the **cosmetic-streaming stutter fix**, and a real **competitive-audio section** (one-spatializer rule, Loudness Equalization for footsteps, LatencyMon/DPC driver swap).',
    ],
  },
  {
    version: '0.2.7',
    date: '2026-06-18',
    highlights: [
      'NEW **Windows restore point before applying** — we now create a real System Restore point automatically before any tweak that needs admin, folded into the *same* UAC prompt (no extra click). Best-effort and non-blocking. New toggle in Settings → Safety net (on by default), plus a one-click "Enable System Protection" button for PCs where it\'s switched off.',
      'NEW **Rig-specific advisories on the dashboard** — the app now reads your GPU and CPU and points you at the right guidance: a **Radeon** card (Anti-Lag 2, and a warning to never use the VAC-banned Anti-Lag+), an **Intel Arc** card (ReBAR is worth ~20-40%, stay current on drivers), an **Intel APO** nudge (14th-gen K / Core Ultra — up to ~14% FPS most people never enable), and an **AMD X3D** check (make sure games land on the V-Cache cores). No more NVIDIA-only blind spot.',
      'NEW **Windows-update drift warning** — if a Windows update lands after you\'ve tuned, the dashboard now flags that some tweaks may have been silently reverted and links you straight to a re-check.',
      'NEW **AMD Radeon + Intel Arc guides** in the Guides library, mirroring the depth of our NVIDIA guidance, plus a Windows 10 end-of-support advisory (support ended Oct 14, 2025).',
    ],
  },
  {
    version: '0.2.6',
    date: '2026-06-18',
    highlights: [
      'NEW **Disable Fast Startup (keeps hibernation)** — a clean, reversible tweak that makes every shutdown a true cold boot (clears stale driver/network state, fixes intermittent stutter, post-update glitches, and dual-boot clock drift). Unlike fully disabling hibernation, sleep/hibernate still work. Catalog now 100 tweaks.',
      'FIX **Honesty pass on three aging tweaks (2026 audit).** *Disable Dynamic Tick* is a Microsoft debug-only flag now tied to mouse-input desync on Windows 11 — it\'s been de-recommended, gated to Windows 10, and pulled from the Frame Pacing + Asta presets. *Network Throttling Index* shows no measured FPS/latency gain in current instrumented testing — the inflated claim is gone and it\'s out of the default presets (still available if you want to test it). *Disable MPO* is now correctly framed as a fix for a specific multi-monitor flicker bug, not an FPS boost, and got a 24H2 reliability fix (OverlayMinFPS=0).',
      'NEW **"Tweaks we deliberately DON\'T do" guide** — an honest rundown of popular "FPS boost" tweaks that are placebo or harmful (page file off, Realtime priority, 8000 Hz polling, debloat scripts, disabling Defender/mitigations) and the ones whose advice reversed (HAGS and Game Mode stay ON). Find it in Guides. Not being snake-oil is the whole point.',
    ],
  },
  {
    version: '0.2.5',
    date: '2026-06-18',
    highlights: [
      'NEW **Opens maximized** — the app now launches filling your screen instead of a 1280×800 window. Window controls stay (it\'s maximized, not borderless fullscreen), so you can still un-maximize or move it whenever.',
      'NEW **Gunther is here (Adventure Time theme)** — the pro-tip toast now shows the real Gunther, alternating every few seconds between cowl-Gunther and his cozy holiday-sweater look. The placeholder penguin emoji is retired.',
    ],
  },
  {
    version: '0.2.4',
    date: '2026-06-11',
    highlights: [
      'FIX **Removed a duplicate tweak** — "Disable Multi-Plane Overlay (MPO)" was listed twice (`display.mpo.disable` + `monitor.mpo.disable`), both writing the identical `HKLM\\…\\Dwm\\OverlayTestMode = 5`. Consolidated to one entry (kept the correctly-categorized `monitor` one, merged the anti-cheat "safe" tags onto it so the green AC pills stay). Catalog 100 → 99 tweaks, v1.8.5.',
      'INFO **Honest scope on the TCP ACK/Nagle tweak** — rewrote the copy to be straight with you: this only touches TCP, and Fortnite / Valorant / CS2 / Apex all run gameplay over UDP, so it will NOT change your in-match ping. Where it actually helps is TCP traffic — game launchers, login/matchmaking channels, downloads, voice, browser. The effect is real but narrow, not a universal "ping fix." We compete on not being snake-oil, so the description now says so.',
    ],
  },
  {
    version: '0.2.3',
    date: '2026-05-18',
    highlights: [
      'FIX **Adventure Time TipsToast — hand-drawn penguin SVG looked nothing like Gunther; replaced with the system penguin emoji 🐧** rendered by the OS emoji font (Segoe UI Emoji on Windows, Apple Color Emoji on Mac, Noto Color Emoji on Linux). Professionally-drawn, instantly recognizable as a penguin, no IP question. Placeholder until a licensed Gunther image is dropped into `public/` — when that happens the span swaps to an `<img>` tag. Wenk animation kept (2.4s ±1.5° waddle bob).',
    ],
  },
  {
    version: '0.2.2',
    date: '2026-05-18',
    highlights: [
      'NEW **Adventure Time TipsToast glyph — switched back to Gunther the penguin** (asset usage permission cleared by Diggy 2026-05-18). Redrawn from scratch in canonical Adventure Time house style: white/cream rounded egg body with thick black outline, black "hood" wrapping the top of the head and dipping down the back/sides like a cape, orange diamond beak with a horizontal mouth line, two black dot eyes with tiny white catchlights, two black flipper-wings angled outward, two orange waddle-feet under the body, faint vertical belly cleft. Replaces the v0.2.1 Grass Sword fallback. Animation swapped from `grass-sword-shimmer` (green drop-shadow pulse) to `gunther-wenk` — a 2.4s gentle ±1.5° waddle bob with a 1.5px hop, transform-origin pinned at the feet so he rocks like he\'s wenking in place.',
    ],
  },
  {
    version: '0.2.1',
    date: '2026-05-14',
    highlights: [
      'FIX **Fortnite-pro context: G-Sync OFF, not ON** — v0.2.0\'s monitor optimal-settings table recommended G-Sync ON for Fortnite. Pros don\'t use it at 240+ Hz with stable FPS above refresh. Per Blur Busters\' G-Sync 101 research, G-Sync adds ~1ms versus raw V-Sync-off rendering, and tearing is essentially invisible at 240/360 Hz — pros take the marginal latency win. **Dell AW2523HF** (your monitor), **AW2521H** (Bugha\'s), **AW2518 family** (Reet\'s) all flipped to G-Sync OFF + V-Sync OFF + Reflex On+BOOST + uncapped-or-refresh-3 cap for the Fortnite-pro profile. Default fallback message + NVPI guide + recommended-gear monitor section + latency-budget guide + TipsToast pro-tip text all carry the Fortnite-specific caveat. **For other games (Valorant / CS2 / Apex) the standard G-Sync stack still wins** — this is a Fortnite-pro-specific exception, not a blanket rule.',
      'FIX **Adventure Time TipsToast glyph — switched from a "Gunther" penguin to Finn\'s Grass Sword** — the penguin attempt didn\'t nail the canonical look (Gunther is white-bodied with simple accents, my SVG had a black body). The Grass Sword is more recognizable from primitives: curved green leaf-shape blade with serrated edges + lighter inner core + spine highlight, brown wooden grip with wrap detail + crossguard + round pommel, small magical-green sparkles + a 3.4s subtle glow shimmer. Zero IP risk — built entirely from SVG primitives, not traced from any frame.',
    ],
  },
  {
    version: '0.2.0',
    date: '2026-05-14',
    highlights: [
      'FIX **Network Audit probe — link speed / first-hop RTT / subnet detection all working now**. The v0.1.97 bug: `Get-NetAdapter.LinkSpeed` is sometimes a string like "1 Gbps" and sometimes a uint64 bps depending on PS version, so the math `LinkSpeed / 1000000` threw silently and killed the rest of the try block — taking out the subnet + adapter info too. Switched to CIM `Win32_NetworkAdapter.Speed` (always uint64 bps). Also filtered out Hyper-V / WSL virtual default routes (NextHop = 0.0.0.0). First-hop RTT now has a TCP-port-53 fallback when ICMP is blocked. APIPA addresses excluded from the local-IP filter.',
      'NEW **Router admin page link** on Network Audit. Card now surfaces `http://<your gateway IP>` as a clickable button + a "try https://" fallback. Default-creds nudge ("admin/admin or the sticker on the bottom").',
      'NEW **Cited sources for every router vendor\'s tips** — 10 vendor tip-blocks now carry a "Cited sources" footer linking the official QoS docs + the canonical reddit / forum threads. UDM: Ubiquiti docs + r/Ubiquiti bufferbloat thread + pon.wiki. MikroTik: official Queues docs + DSCP-marking forum thread. AT&T BGW320: Mark\'s Page bypass guide + pon.wiki + r/ATTFiber. Every vendor we have tips for now backs them up with a real source the user can read deeper.',
      'FIX **Monitor firmware card no longer surfaces capture cards** — AVerMedia AVT GC573 was showing up as "an 8-year-old monitor" because it advertises EDID even though it\'s a video sink, not a panel. Added `is_capture_card_edid()` filter matching AVerMedia / Elgato / Magewell / Blackmagic DeckLink vendor codes + model substrings. Same approach as the GPU-panel fix in v0.1.94.',
      'FIX **Monitor age framing — no more "X years old, panic" warning** — manufacture year doesn\'t mean firmware is out of date. A 2019 monitor with current firmware is fine; a 2025 one without is not. Dropped the alarmist amber-bordered "ageYears ≥ 2 → stale" treatment. Manufacture year still shows but as a neutral fact, not a warning.',
      'NEW **Per-monitor optimal competitive-gaming OSD settings** — when we detect a model in our curated table, the card now surfaces vendor-specific best settings (refresh / response time mode / dark stabilizer / preset / G-Sync / HDR / sharpness / brightness) with a "why" for each row + a cited source URL (RTINGS, TFTCentral, ProSettings). First entries: **Dell Alienware AW2523HF** (your monitor), **AW2521H** (Bugha\'s), **ZOWIE XL2566K** (Peterbot\'s) + **XL2546K**, **AW2518 family** (Reet\'s).',
      'FIX **RAM Advisor flow clarity — "Hop, not a dead-end" replaced** — the old header was confusing nonsense. New unknown-IC block titled "We couldn\'t infer the IC die from the part number" with 2 ordered options (run Thaiphoon Burner, or paste the part number into Die Finder). Plus a **new "How the full flow works" card** under the modules list that walks all 5 steps: identify IC → look up timings in /guides → enter in BIOS → validate with TestMem5 → refresh this card to verify. No more "what do I do with this?" gap. Broken `benzhaomin/HynixModules` link replaced with the working Die Finder lookup.',
      'IMPROVE **TipsToast theme fix — Gunther for Adventure Time, wand for Cosmo & Wanda** — the generic wand glyph was on Adventure Time, which had no character connection. Moved the wand (Wanda\'s wand) to the **Cosmo & Wanda** theme where it actually belongs, and gave Adventure Time a custom **Gunther** penguin SVG (black body / white belly / yellow beak + feet / two eyes, 2.6s gentle bob animation). Both glyphs share the same rotating tips pool. Built from SVG primitives — no asset, no IP angle.',
    ],
  },
  {
    version: '0.1.99',
    date: '2026-05-14',
    highlights: [
      'IMPROVE **BIOS Audit now detects your motherboard + vendor + BIOS firmware version** and loads a per-vendor BIOS UI menu map. ASUS / MSI / Gigabyte / ASRock each get their own curated map covering the Advanced Mode hotkey + exact menu paths for Secure Boot, TPM, CSM, EXPO/XMP, SMT, PBO/Curve Optimizer, and Resizable BAR. Every fix line on the audit checks now appends "**On your ASUS board: Ai Tweaker → Ai Overclock Tuner → D.O.C.P. Standard**" instead of generic guidance.',
      'NEW **"What your BIOS UI exposes vs what needs SCEWIN" split panel** — green column lists what your specific board\'s BIOS UI lets you tune (e.g. ASUS X670E+: PBO + per-core Curve Optimizer, EXPO/DOCP, CPU/SOC voltage, Q-Fan curves). Amber column lists what your board hides + needs SCEWIN to read (e.g. ASUS: per-DRAM-channel secondary timings on some boards, hidden CBS leaves, OEM-locked microcode hashes). No more guessing whether your board exposes a setting.',
      'FIX **Static-IP guidance for the WAS-110 timeout — exact commands + revert** — replaced the generic "add a static route" text with a step-by-step PowerShell flow that\'s safer than touching the router config: open admin PowerShell → `Get-NetAdapter` to find your adapter → `New-NetIPAddress -InterfaceAlias \'Ethernet\' -IPAddress 192.168.11.42 -PrefixLength 24` to add a SECONDARY IP (your main IP/gateway/DNS stay untouched) → ping the stick → revert with `Remove-NetIPAddress -IPAddress 192.168.11.42 -Confirm:$false`. Notes that the secondary IP is volatile by default — clears on reboot unless you add `-PolicyStore PersistentStore`. Zero risk of breaking your existing network state.',
      'INFRA **`bios_audit_probe` now reads Win32_BaseBoard + Win32_BIOS** — `moboManufacturer`, `moboProduct`, `biosVendor`, `biosVersion`, `biosReleaseDate` (yyyy-mm-dd) returned in the same JSON blob. Cargo tests still at 71/71.',
    ],
  },
  {
    version: '0.1.98',
    date: '2026-05-14',
    highlights: [
      'NEW **BIOS Audit card on /diagnostics** — reads every BIOS-adjacent setting Windows can see indirectly and compares it against the per-game ideal config. Checks: **UEFI vs Legacy (CSM)**, **Secure Boot**, **TPM 2.0**, **SMT / Hyper-Threading**, **EXPO/XMP active** (derived from DDR speed vs JEDEC default — DDR5 > 4800 MHz or DDR4 > 2666 MHz = profile trained), **active power plan** (warns on Balanced / Power Saver). Per-check verdict: ✓ pass / ◐ warn / ✗ fail / ◇ unknown with one-line "flip this in BIOS" guidance.',
      'NEW **Per-game profile selector** — Fortnite / Valorant / CS2 chips at the top of the BIOS Audit card change the verdict math. Fortnite + Valorant flag missing Secure Boot/TPM as **fail** (FNCS + Vanguard require them); CS2 flags them as **warn** (VAC doesn\'t care but FACEIT does). Each game profile also has a one-line blurb explaining its anti-cheat reality.',
      'IMPROVE **Honest "what we can\'t read" panel** — clearly lists the BIOS values Windows can\'t expose (PBO + Curve Optimizer per-core, EXPO timing values, SVID behavior, LLC, voltage curves, Resizable BAR + PCIe Gen running) with a direct link to `/guides → SCEWIN` for the full-audit dump-and-diff workflow. No more guessing on age — if we can\'t read it, we say so.',
      'NEW **`bios_audit_probe` Tauri command** — single PowerShell roundtrip via `Get-ComputerInfo` + `Confirm-SecureBootUEFI` + `Get-Tpm` + `Win32_PhysicalMemory` + `powercfg /getactivescheme`. 6 unit tests cover the EXPO/XMP derivation (DDR4 vs DDR5 JEDEC thresholds). 71/71 cargo tests passing.',
    ],
  },
  {
    version: '0.1.97',
    date: '2026-05-14',
    highlights: [
      'NEW **Network Audit card on /diagnostics** — pro-Fortnite setup punch-list that runs `Get-NetRoute` + `Get-NetAdapter` + `Get-NetNeighbor` + a Cloudflare cdn-cgi trace in one pass, then surfaces each check as ✓ pass / ◐ warn / ✗ fail / ◇ unknown with one-line fix guidance. Checks: **wired vs Wi-Fi** (Wi-Fi at gaming time fails — concrete fix), **link speed** (warns under 1 Gbps), **CGNAT** (flags 100.64.0.0/10 public IPs → call ISP), **first-hop RTT** (gateway ping, pass <2ms / warn <5ms), **WAS-110 stick subnet reachability** (the exact answer to "why does 192.168.11.1 time out in my browser").',
      'NEW **Router-vendor detection + tips** — gateway MAC OUI lookup matched against a bundled 40-entry table covering **Ubiquiti / ASUS / Netgear / TP-Link / MikroTik / Netgate (pfSense) / Eero / Google Nest WiFi / AT&T BGW320 / Verizon FiOS / Xfinity / Apple AirPort / Synology / Cisco-Linksys**. When matched, the card surfaces a per-vendor tips block with concrete Fortnite-optimization steps (CAKE Smart Queues % for UDM, mangle DSCP marking for MikroTik, the "bridge mode" steps for Xfinity XB7/8, etc.) plus a "this is an AT&T BGW320 — bypass it via WAS-110" callout when the gateway is still the carrier device.',
      'FIX **WAS-110 / ONU stick "192.168.11.1 timed out" — clear fix-it block** — when the configured URL is a `192.168.11.x` address AND the error message mentions timeout/unreachable, the OnuStickCard now renders an in-place explanation: "this is a routing problem, not a dead stick" + 3 ordered fixes (static route on your router / use router CLI for DDMI / direct-plug a laptop into the stick host port). Cross-references the new Network Audit\'s subnet check so users can see exactly what their PC\'s actual subnet is.',
      'NEW **`network_audit_probe` Tauri command** — single PowerShell roundtrip, ~1-2s per probe, no extra deps. 7 unit tests cover OUI lookup + CGNAT detection + subnet reachability. 65/65 cargo tests passing.',
    ],
  },
  {
    version: '0.1.96',
    date: '2026-05-14',
    highlights: [
      'NEW **/hardware "Build like Peterbot" hero stack** — the canonical pro-tier Fortnite PC build in one card at the top of the page. Walks 9 new PC-build categories (CPU / GPU / RAM / motherboard / storage / cooling / PSU / case / networking), lifts the GOAT pick from each, renders as a single shoppable list with vendor links. Current revision: **9800X3D · RTX 5080 · 32GB DDR5-6000 CL30 · X870E Strix · 990 Pro 2TB · Arctic LF III 360 · Corsair RM1000x · Lancool 216 · WAS-110 + UDM Pro Max**. Last-verified date stamp surfaces freshness. Bumps per release when a new flagship lands.',
      'NEW **PC-build category ladders** — every new category gets the same tier ladder treatment as the existing peripheral pages: **CPU** (9800X3D GOAT / 7800X3D pro / 14900K pro / 7600X budget), **GPU** (5090 / 5080 / 5070 Ti / 5060 Ti 16GB), **RAM** (Trident Z5 Royal Neo CL28 / Corsair Vengeance CL30 / Fury Beast CL36), **Motherboard** (ROG Strix X870E-E / B650 Tomahawk / B650M PG Lightning), **Storage**, **Cooling**, **PSU**, **Case**, **Networking** (including the **AT&T XGS-PON bypass via WAS-110 SFP+** at GOAT tier — same setup competitive streamers run for sub-10ms latency).',
      'NEW **Networking section explicit on the WAS-110 + UDM/OPNsense path** — first time the app endorses the AT&T BGW320 bypass as canonical. Caveat that stock Azores firmware works but the **8311 community firmware** is what our `/toolkit → ONU stick` card reads for temps + optical bias. Links pon.wiki\'s install guide for the firmware flash.',
    ],
  },
  {
    version: '0.1.95',
    date: '2026-05-14',
    highlights: [
      'NEW **Driver check now does real version compare against vendor-latest** — the age-based "Check for newer" heuristic was a lie: a 2-year-old Realtek HD audio driver might genuinely be the latest one ever released, and we were warning about something we didn\'t actually know. Replaced with a Cloudflare worker (`optmaxxing-driver-oracle`) that scrapes NVIDIA\'s public AjaxDriverService daily, caches the latest GeForce Game Ready Driver version in KV, and exposes it via `GET /latest`. The driver-health card now fetches that in parallel with the WMI scan and does an actual version diff. Badges become honest: **Update now** (red — known-bad blocklist match), **Update available — v596.49** (amber — vendor has a newer version; click for download / release notes), **Stable · up to date** (green check — verified equal to vendor-latest), or plain **Stable** (gray — no known-bad match AND no oracle for this vendor, so we don\'t pretend to know).',
      'IMPROVE **Driver-health card — honest copy** — "Drivers — stale + known-bad scan" → "Drivers — known-bad + vendor-version check". Top-line note: "8 driver(s) confirmed up-to-date against vendor-latest. Others have no public version oracle — installed version + date shown for reference." Tooltip on every badge explains exactly what we did (and didn\'t) check. Each driver row shows installed version, WMI internal version, install date, age — but age is now purely informational, no warning attached.',
      'INFRA **NEW Cloudflare worker `optmaxxing-driver-oracle`** at `optmaxxing-driver-oracle.maxxtopia.workers.dev`. Cron-triggered daily at 06:00 UTC. Hits NVIDIA AjaxDriverService with psid=125 / pfid=1004 (RTX 50 Series consumer anchor) to retrieve the Game Ready Driver version. Caches in KV `driver-oracle` (id `cc624c94...`) with 36h TTL — stale-while-error semantics so a failed scrape never clears the cache. Currently NVIDIA-only; AMD + Intel Arc stub null until those vendors expose a usable API.',
    ],
  },
  {
    version: '0.1.94',
    date: '2026-05-14',
    highlights: [
      'FIX **Capture cards no longer hijack the "Primary GPU" slot** — Win32_VideoController exposes capture cards (AVerMedia GC573, Elgato HD60 X, Blackmagic Decklink, Magewell, etc.) as display-class devices, so the Diagnostics page could land on the capture card as the "primary GPU" instead of the real RTX/Radeon next to it. New `is_capture_card()` filter in `specs/gpu.rs` skips them in the primary-GPU heuristic. Falls back to the lone-capture-card case during driver reloads so the panel still shows *something* useful. 3 new unit tests guard the matcher.',
      'IMPROVE **Auto-pin core grid — 8-wide rows + quick-select chips** — the core picker was a single `flex-wrap` row that wrapped at viewport width, which meant a 14900K\'s 32 logical cores produced jagged rows that didn\'t align with the actual P/E topology. New `CoreGrid` component renders P-cores and E-cores as **separate sections** with their own headers + 8-column grids, plus a row of quick-select chips above (**All P** / **All E** / **All** / **None**). On a 14900K: row 1-2 = the 16 P-core logical IDs, row 3-4 = the 16 E-cores, the boundary is obvious. Uniform CPUs (AMD desktop / pre-12th Intel) get a single section.',
      'IMPROVE **/diff drifted rows auto-expand** — when a tweak shows `✗ got reverted externally`, the per-action breakdown (`Currently 0, target 1` etc.) was hidden until you clicked the row. Now drifted + partial rows expand by default so the actionable detail — what value the live system has vs what we wrote — is visible immediately. Matches + trust-only rows still collapsed.',
      'IMPROVE **/tweaks "Verify all" — discoverability pass** — the scan-rig-state button now reads **Verify all** (accent-color CTA, no longer a plain border) when no scan has run. Post-scan it dims back to a regular border button reading **Re-verify all**. Sub-header gets a one-liner pointing at the button when audit state is empty. Tooltip rewritten in plain English: "tags rows with ✓ already-on / ✗ not-on / ◇ script-only so you skip what\'s already applied." Same audit infrastructure as before — just findable now.',
    ],
  },
  {
    version: '0.1.93',
    date: '2026-05-14',
    highlights: [
      'NEW **Re-apply drifted tweaks on /diff** — when something outside the app (Windows Update / vendor tool / Settings toggle) reverts a registry value we wrote, the row goes from `✓ verified in place` to `✗ got reverted externally`. Now each drifted row gets a per-tweak **Re-apply** button, and the summary strip gets a **Re-apply N** button that batches all drifted tweaks behind a single UAC. Re-apply only re-writes the value(s) we originally wrote — doesn\'t touch anything else on your rig. Page-header copy + tooltip on the "got reverted externally" badge now spell out that the app didn\'t undo anything, an external actor did.',
      'IMPROVE **Driver-health badge labels — action-oriented** — `known-bad` → **Update now** (red), `stale` → **Check for newer** (amber, with class-specific tooltip explaining 90-day GPU vs 18-month chipset thresholds), `ok` → **Stable** (green). Each badge has a hover tooltip with the full reasoning. Card top-line note rewritten: "N drivers — all stable, nothing to update" or "N need an update now (known-bad) · M worth checking for a newer version."',
      'FIX **Broken external links** — 7 product / spec URLs that had rotted: **GameSense Radar** now points at the benjyfishy edition (`/products/benjyfishy-radar`, not `/products/radar`); **Artisan Hien** mousepad updated to the new `/global/fx-hien` path (Artisan reorganized their site); **Tiger Arc 2 skates** moved from the dead `tigergamingofficial.com` to `esptiger.com`; **Drunkdeer G75**, **Endgame Gear KB65HE 8K**, **Pulsar X2 V3**, **Wooting 60HE+** all updated to current product-page slugs. Plus citation-link fixes: **Hynix Modules DB** (benzhaomin\'s GitHub Page was retired) → Die Finder at fpsheaven.com; **NVIDIA Reflex whitepaper** PDF (404\'d) → official Reflex platform + Reflex 2 articles; **Microsoft kernel priorities** doc URL renamed by MS → new path; **Russinovich standby-list explainer** (Sysinternals Learn URL deprecated) → Sysinternals blog reference. All 12 fixes HTTP-checked to confirm 200 OK.',
    ],
  },
  {
    version: '0.1.92',
    date: '2026-05-14',
    highlights: [
      'FIX **/diff "can\'t tell" labels were unhelpful** — applied tweaks that hit BCD edits or PowerShell scripts were rendering as a generic `? can\'t tell` summary, which made it look like the app didn\'t know what it had applied. Replaced with action-kind-aware copy: **BCD edits** that we wrote during an admin apply now render `◇ applied (no re-read)` with a tooltip explaining that re-verifying BCD needs admin to query; **PowerShell scripts** render `◇ applied (no re-read)` because they\'re imperative (cache clears / service stops / etc.) and have no persistent value to read back. The genuine drift / revert detection on `registry_set`, `registry_delete`, and `file_write` is unchanged — those still show ✓ verified in place or ✗ got reverted. New summary strip: `✓ verified in place`, `✗ got reverted`, `◐ partly in place`, `◇ applied (no re-read)`, `! check failed`. Page-header copy updated to explain the distinction so users aren\'t left guessing what ◇ means.',
      'NEW **Driver health card** on `/diagnostics` — WMI `Win32_PnPSignedDriver` pass that classifies each signed driver as GPU / Chipset / Audio / Network / Storage and flags **stale** (older than the class threshold — 90 days for GPU, 18 months for everything else) or **known-bad** (matches a bundled list of NVIDIA versions with documented regressions: 555.99 UE5 stutter, 565.90 Raptor Lake instability, 566.03 RTX 40-series pop-in). NVIDIA gets its user-facing version derived from the Microsoft-internal WMI string (`32.0.15.7270` → `572.70`). Vendor download links open in the external browser — NVIDIA, AMD, Intel Arc, Realtek, Killer, Intel Ethernet. **Honest scope**: read-only scan, not a driver-update notifier — we don\'t fetch latest versions from vendor APIs.',
      'IMPROVE **Guide link sweep** — first-mention of every external tool / product is now a clickable link instead of bare text. Hits the high-volume guides: **browsers.md** (Brave / LibreWolf / Vivaldi / Chrome / Firefox / uBlock Origin / NextDNS / Pi-hole), **hall-effect-keyboards.md** (Wooting 80HE / 60HE+ / 60HE, Endgame Gear KB65HE, Apex Pro TKL Gen 3, Razer Huntsman V3 Pro, Drunkdeer G75 + A75, Akko MOD007), **gaming-mice.md** (GPX2 / Viper V3 Pro / Pulsar X2 V3 / OP1 8K / ZOWIE EC), **scewin-advanced.md** (TestMem5 / OCCT), **amd-intel-features.md** + **bios-per-chipset.md** (Cinebench R23 + OCCT + Process Lasso, with cross-link to our own /auto-pin Auto-pick as the no-third-party alternative), **rgb-shutoff.md** (G HUB / Synapse / iCUE / GG / OpenRGB). ram-bios-recipes.md + pickup-macros.md already had links from prior releases.',
      'ANALYSIS **Telemetry now actually has a read-side** (shipped with v0.1.91). Looked at 90 days of events: 46 total, mostly app.launch from dev rebuilds, 4 tweaks ever applied (peripherals.rgb-control-apps.autostart-disable applied twice, display.refresh.maximize once, peripherals.usb.coalescing-disable-pinnacle once). 2 unique rigs, 1 active in the last 30 days. RGB-kill is the clear cost/benefit winner so far. Conclusion: at this scale telemetry is tooling-validation, not user-research. Future-queued: `tweak.reverted` + `tweak.failed` events, anonymous rig-class hash in payload, `page.viewed` for guides — all on hold until user count > 10 to avoid measuring our own dev cycle.',
    ],
  },
  {
    version: '0.1.91',
    date: '2026-05-14',
    highlights: [
      'FIX **Reet card was wrong — listed as KBM, he\'s a controller pro.** Card rebuilt around his real config: SCUF Reflex / SCUF PS5, Builder Pro preset with custom build binds (LT stairs / LB roof / RT wall / RB floor), Look 50/60, ADS 16/16, Build + Edit ×1.7, both stick deadzones 6%, Alienware AW2518HF 240 Hz. Apex Pro Mini now correctly noted as the chat / menus keyboard, not the primary input. Updated voice + credential to surface "controller pro in a KBM-loudest scene". Added `controller` field to the rig type + a "Controller" row in the rig snapshot.',
      'AUDIT **Grind cards — gear refresh across 7 pros** against ProSettings.net + specs.gg (April–May 2026 dumps). **Mongraal**: was 800 DPI / 6.7% / Logitech GPX2; corrected to 1600 DPI / 3.2% / Razer Viper V3 Pro + Wooting 60HE v2 Silver split. **Clix**: was Razer Viper Ultimate / Logitech G Pro / 240 Hz; corrected to Finalmouse Ultralight X Sakura / Apex Pro Mini Gen 3 / Alienware AW2523HF 360 Hz + 8.7/6.3 sens. **Veno**: was Logitech GPX2 / Wooting 60HE+; corrected to Razer Viper V3 Pro / Apex Pro TKL Gen 3 / ZOWIE XL2566K 360 Hz + 6.0 sens. **Bugha / EpikWhale / Khanada / Th0masHD**: rigs added (previously empty or partial). Th0masHD card also gained a "144 Hz + asymmetric X/Y sens on 1600 DPI" insight — counter-example to the spend-more-to-win narrative.',
      'IMPROVE **SCEWIN guide rewritten for clarity + advanced use** — article body restructured around the actual workflow (dump → diff → audit → BIOS UI → verify) instead of the previous "why read-only" lecture. Added a **"What to actually look for"** section with concrete BIOS variables grouped by FPS / latency / memory / CPU / display — Resizable BAR, CSM, PCIe ASPM, Power Supply Idle Control, Memory Context Restore, Power Down Mode, PBO + Curve Optimizer, MCE, C-States, SVID, Primary Display PEG. Flow panel above also tightened (each step\'s blurb sharper, headline reflects "audit" not just "safe flow"). The never-write-via-SCEWIN rule is preserved as the step-3 amber-warning card.',
      'FIX **Monitor firmware card — "parse WmiMonitorID JSON" error fixed** — two bugs in the WMI probe. (1) The script assigned to `$pid`, which is a **PowerShell read-only automatic variable** (process ID). The assignment silently failed under `$ErrorActionPreference = SilentlyContinue`, so `productCode` ended up holding the PowerShell process\'s PID instead of the monitor\'s EDID product code. Renamed to `$prod`. (2) `ConvertTo-Json -InputObject` on a small ArrayList in PS 5.1 can emit a bare object or a `{Value, Count}` envelope instead of a JSON array, which is why serde saw a map at line 1 col 1 instead of a sequence. Now the script (a) wraps EDID byte→char conversion in a robust `Convert-EdidBytes` helper that filters non-printable codepoints, (b) forces `[string]` cast on every text field so a stray Char[] can\'t serialize as a nested object, (c) post-processes the JSON to guarantee an array wrapper. Now decodes both the Dell AW2523HF panel and AVerMedia AVT GC573 capture-card EDID without crashing.',
      'NEW **Auto-pin "Auto-pick for this rig" button + P/E-core detection** — the auto-pin daemon now scans your CPU\'s logical-processor topology via Windows\' `GetLogicalProcessorInformationEx(RelationProcessorCore)` and classifies each core by `EfficiencyClass`. Hybrid Intel (12th–15th gen / Core Ultra) reports P-core IDs separately from E-core IDs; AMD desktop and pre-12th Intel report `isHybrid: false` and the recommender falls back to "all cores" (or first 16 cores on dual-CCD parts). Per-rule "Auto-pick" link applies the recommendation in one click; the core-button grid in the edit view now color-codes **P** (green) vs **E** (amber) so you can see the topology. **On an i9 14900K**: Auto-pick selects the 16 P-core logical IDs (cores 0–15 with HT siblings), leaves the 16 E-cores out — the UE5 main thread stops bouncing between heterogeneous cache topologies, biggest win for Fortnite + Marvel Rivals stutter.',
      'NEW **Marvel Rivals NVPI profile + game-registry entry** — 12-setting `.nip` for `Marvel-Win64-Shipping.exe` (the UE5 build by NetEase) at `/guides → NVIDIA Profile Inspector → one-click downloads`. Same family as Fortnite-pinnacle: Threaded Optimization OFF (main-thread stutter fix), Power Mgmt Prefer Max, VSync force-off, Texture filtering High Performance, FXAA + MFAA off, Pre-rendered frames 1, Ansel disabled. Marvel Rivals also added to the games registry (🦸 glyph, `nexus` anticheat = NetEase Anti-Cheat) so it shows up in /tweaks game-filter chips, /guides callouts, Session-page suspend lists, and the Auto-pin quick-pick row.',
      'NEW **Pickup-macro / "suction cup" guide** at `/guides → Pickup macros`. Step-by-step setup on both keyboard families that can do it without third-party software: **Wooting** (Dynamic Keystroke / DKS in Advanced Keys — 4 actuation positions per key, bind E to columns 1–4 for 4-tap firmware spam) and **SteelSeries Apex Pro** (GG → Engine → Macro Editor — record E, duplicate 3-4×, 15-30 ms delays, bind to E with "On press" trigger). Includes anticheat reality-check: EAC/BattlEye don\'t ban hardware macros today but tournament rulebooks vary — pickup-spam stays ranked-only by default.',
      'NEW **Telemetry read path — operator /summary endpoint + Python report script**. Telemetry events were writing to KV `telemetry-events` since v0.1.62 but nothing was reading them — events accumulated unanalyzed. Added a `GET /summary?days=N` endpoint to the telemetry worker (operator-token-gated via `TELEMETRY_ADMIN_TOKEN` secret, constant-time compare, 503 by default if no token set) that aggregates KV events server-side and returns total counts, unique-rig count, distributions by kind / version / day / region, top-15 tweaks + presets, and the 25 most recent events. Companion CLI at `scripts/telemetry-report.py` pulls the JSON + pretty-prints with ASCII bars (Windows cp1252 safe). Days clamped to [1, 90] matching KV TTL. No deviceId hashes ever echoed in the response — aggregated into the unique-rigs count only.',
    ],
  },
  {
    version: '0.1.90',
    date: '2026-05-14',
    highlights: [
      'NEW **NVPI guide — "How to verify the .nip actually changed your settings"** — the import-success / Apply-clicked feedback doesn\'t tell you whether the values actually committed to the driver profile DB. Added a 5-step verification flow: (1) immediately after Apply, scroll the same game profile in NVPI and confirm each setting reads the imported value; (2) close + reopen NVPI, values must persist; (3) reboot + reopen NVPI, values must still persist (strongest "did it save" test); (4) in-game test for Fortnite — Threaded Optimization OFF should reduce render-thread stutters in dense build-fights; (5) re-verify after any GeForce driver update (setting IDs can re-map).',
      'NEW **SCEWIN guide — flow panel above the article** — same UX pattern as the NVPI downloads panel. 4 numbered step cards: (1) Backup dump `SCEWIN_64.exe /o /s pre-tune.txt`, (2) Diff against a known-good rig, (3) Apply settings in BIOS UI (amber-warning card — never write via SCEWIN, brick risk), (4) Verify post-reboot by re-dumping + diffing against the pre-tune backup. Each step has a one-click copy-command button. Plus a "How to verify the BIOS change actually applied" section added to the markdown body matching the NVPI pattern.',
    ],
  },
  {
    version: '0.1.89',
    date: '2026-05-14',
    highlights: [
      'BUG-FIX **NVPI .nip imports — root cause found** — the v0.1.88 encoding fix was a red herring. The real error was on line 13 col 10 of the import: `System.FormatException: Input string was not in a correct format` from `Number.ParseUInt32`. NVPI\'s XmlSerializer reads `<SettingID>` as a UInt32 in **decimal** form, but I shipped them as hex strings (`1057EB71`). `uint.Parse("1057EB71")` fails because that\'s not a valid base-10 number. **Fixed**: converted all SettingIDs in all 4 .nip files to decimal (e.g. `0x1057EB71 → 274197361`). Re-download from `/guides → NVIDIA Profile Inspector → one-click downloads`. Import should now succeed.',
    ],
  },
  {
    version: '0.1.88',
    date: '2026-05-14',
    highlights: [
      'BUG-FIX **NVPI .nip imports were failing with "Error in XML document"** — Microsoft\'s XmlSerializer (which NVPI uses) bails when the declared encoding doesn\'t match the actual file bytes. My .nip files had `<?xml version="1.0" encoding="utf-8"?>` but NVPI canonically exports UTF-16 with BOM, so the encoding mismatch crashed the import. Fix: dropped the explicit `encoding` attribute on all 4 .nip files — XML parser now auto-detects from the byte stream. Re-download from `/guides → NVIDIA Profile Inspector → one-click downloads` to get the fixed files.',
      'NEW **Element-115 vial — proper lab-flask rebuild** — moved from body pseudo-elements (rect with gradient) to a real React component `<Element115Vial>` with full DOM control. Test-tube silhouette (narrow neck, rounded bottom), cork stopper at top with stopper-indent line, glass highlight on the left, embossed "115" label below. **Three independent bubbles** rise inside the liquid on staggered 2.6s / 3.2s / 3.6s loops. **Three vapor wisps** drift up off the cork on 4.2s / 4.8s / 5.1s loops. Liquid fill cycle kept (cyan→violet, 10s fill/drain). Taller (150px vs 90px) for more visual presence. Generic glassware aesthetic — evokes a lab-flask without copying any specific game asset.',
      'UX **Adventure Time TipsToast — removed character impersonation** — the previous "Jake the Dog" SVG didn\'t look like the show character (stylized abstraction obviously didn\'t land). Replaced with a generic magic-wand-and-star glyph (no character likeness). Label changed from "Jake · tip" to "pro tip". Tip copy neutralized to drop the "bro/dude" voice. Component renamed `JakeTipsToast → TipsToast`.',
    ],
  },
  {
    version: '0.1.87',
    date: '2026-05-14',
    highlights: [
      'FIX **Clix card factual error** — "cheated-by-teammate / cheated-by-Epic narrative" insight was wrong (Clix was cheated on IRL, not by teammates) AND unsourced. Removed entirely. "Big shitter / WonKeeland uncon / Globals Supernova POI" scene-take insight also removed (no URL citation). Voice line rewritten to drop the unsourced "worst pro / 4th-place memes" framing.',
      'FIX **Clix "Famous 4th places" claim now matches its data** — previous insight grouped 4th + 2nd + 3rd placements under a "famous 4th places" heading. Now split into two cited insights: (1) the two actual NA 2024 4th-place finishes (FNCS Major 1 + Major 3 NA Grand Finals, $30K each), and (2) the separate 2nd/3rd-place 2025 NA Central podiums. World Cup 18th-place $112.5K payout split into its own cited line.',
      'FIX **Bugha card — uncited narrative removed** — three unsourced insights deleted: "lucky-snipe World Cup moment" (speculation), "studies VODs rotates around teams" (no source), "Dallas 0-ping lease / missed Summit / 2nd in div cup" (no source). Kept: Solo World Cup 2019 win (Wikipedia cite) + FNCS Major 1 DQ + Epic reversal (Game Rant cite). Voice line restored to verifiable form.',
      'FIX **Khanada card — uncited narrative removed** — "confidence-as-delusion-as-weapon" + "DreamHack Sweden conning Janniz / SHIT ON" + "near-perfect FNCS qualification record" insights deleted (no URL source). Kept: FNCS 2026 Major 1 NA West win (Sportskeeda) + career longevity insight (Liquipedia). Credential line trimmed of the unverified qual-rate claim.',
      'UX **Element-115 readability v2** — non-title body copy was reading dim against the violet-tinted card bg. `--text` lifted #D9C9A3 → #EFE4C2, `--text-muted` to #cebe9c, `--text-subtle` to #9c8e72. Body font-weight bumped 400→500 + 0.005em letter-spacing for legibility on the warm-bone-on-purple combo. Zombies serif headings unchanged.',
      'POLICY **No more scene-take content on grind cards without a URL citation.** Diggy verbal narrative is great for voice/tone but every factual claim on a grind card now requires either a documented URL source (Esports Earnings / ProSettings / Liquipedia / news article) OR universally-known scene fact (championship results, etc). Anything uncertain gets cut — credibility over color.',
    ],
  },
  {
    version: '0.1.86',
    date: '2026-05-14',
    highlights: [
      'NEW **Cosmo & Wanda theme** — 8th profile in the picker. Cosmo-green + Wanda-pink dual-accent on a starry-night purple void. Fredoka cartoon headings. Signature: hand-drawn Cosmo + Wanda SVG fairies (full anatomy — crowns, wings, gold-star wands, Cosmo\'s green spiky hair, Wanda\'s pink curl) perch above the Dashboard hero card, 5.5s hover loop. Background drifts six layers of gold/pink/green/cream sparkles (90s parallax). Primary CTAs grant a gold-star wish burst on click (600ms scale+rotate+fade).',
      'FIX **BMO card — Jake\'s paw removed** — per request: BMO stands alone on the QuickStart card. Jake now lives in the bottom-right viewport as the new tips toast.',
      'NEW **Jake the Dog tips toast — replaces NEPTR** — per request (NEPTR was annoying). Jake\'s SVG avatar (yellow body, ears, white eyes, casual smirk, tongue peek) + 8 rotating in-app tips in Jake\'s laid-back-older-brother voice ("Bro, the secret is..."). Pure DOM-free on every other theme. Pie-toss spring animation replaced with Jake-stretch-in (matches his stretchy mechanic).',
      'NEW **NVPI guide downloads panel** — fixes the broken `.nip` links. The markdown renderer\'s old regex only matched `https://` URLs so relative-path downloads rendered as literal text. Two fixes: (1) `lib/md.ts` now matches site-relative paths starting with `/` and adds the `download` attribute for `.nip`/`.zip`/`.exe`/etc; (2) a new `NvpiDownloadsPanel` React component renders above the NVPI article body with 4 explicit download buttons (Fortnite pinnacle highlighted) that use `fetch + Blob + URL.createObjectURL` for reliable cross-platform save. Every binding + setting count + blurb surfaced inline.',
      'NEW **DMC deepening pass v2** — three new references: (1) **Devil Trigger purple flame** outline on every primary CTA button (hover/focus reveals a violet+crimson radial aura with 0.8s flicker — mimics DMC4/5 DT-mode), (2) **Rebellion + Yamato crossed swords** silhouette on the Asta apply card behind the Ebony & Ivory pistols (heavy Rebellion blade with skull pommel + curved Yamato katana with circular tsuba), (3) **"JACKPOT." catchphrase** in the bottom-left viewport corner — italic serif, faint glow, the Dante finisher line.',
      'UX **Asta page copy clarified** — replaced the motivational manifesto with concise, performance-focused guidance about hardware-aware settings, immediate read-back, reboot persistence, and benchmark evidence. AstaCard quotes updated to match.',
      'UX **Readability bump on dark themes** — `--text-muted` lifted 8-15% on Akatsuki (#9F8E7E → #b8a896), DMC (#c4b89a → #d4c8a4), Element-115 (#B0A085 → #c4b598), and Bumblebee (#bda87a → #cdbb8a). Long-form research articles + tweak descriptions read sharper now. Theme identity preserved (the warm-cream / warm-bone vibes stay; the dim-gray is just gone).',
    ],
  },
  {
    version: '0.1.85',
    date: '2026-05-13',
    highlights: [
      'NEW **Adventure Time — BMO card chrome on QuickStart** — the first-run onboarding card on the Dashboard now *becomes* BMO when the Adventure Time theme is active. Mint-green body (#5db4a3), full-width pixel-eyes + mouth header strip, full-width D-pad + 2 color buttons + speaker-grille footer. Step cards inside go cream-colored to read as "BMO\'s screen content". **Jake the dog\'s yellow stretchy paw** reaches in from the upper-right corner to grip the card (Jake hangs with BMO constantly — canonical).',
      'NEW **Adventure Time — NEPTR tips toast** — the Never-Ending Pie Throwing Robot now lives in the bottom-right of the viewport when the AT theme is active. Microwave-bot SVG avatar (full anatomy: door, glass reflection, eyes, speaker grille, power button, pie-launch nozzle) + a rotating pool of 7 in-app tips on a 14s interval. Pie-toss spring animation on mount. Dismissible per-session. Renders nowhere on other themes.',
      'FIX **Adventure Time — Finn hat resized + proportions** — the previous hat used `preserveAspectRatio=none` and stretched the ears horizontally into ovals. Hat is now composed of three layered backgrounds (left ear / right ear / dome+brim) so ears stay round at fixed 80×72px while the dome still spans the card width. Hat is also bigger overall (120px tall vs 84px). Bob loop kept.',
      'NEW **Akatsuki — accurate 3-tomoe Sharingan watermark** — the bottom-right watermark wheel was simplified and didn\'t read as canonical Sharingan. Redrawn from scratch: thin black outer ring, red iris with subtle inner highlight, central black pupil, three proper teardrop-shaped tomoe at 120° intervals (the bulged-curl shape from the show, not just "comma marks"). 56×56px, drop-shadow glow, 22s rotation.',
      'NEW **Akatsuki — Itachi\'s crow Genjutsu burst on primary CTAs** — every `.btn-chrome.bg-accent` button (Apply, Tune, Open Discord, etc) now scatters 6 crow silhouettes outward when clicked, mimicking the Tsukuyomi crow scatter from the show. CSS-only via two pseudo-elements with 850ms keyframe animations on `:active`. Reduced-motion safe.',
      'FIX **Element-115 — removed redundant Mc tile from Pricing $115 card** — the PriceCard component already has an inline Mc·115 atomic-symbol decoration in its top-right corner; the theme-overlay tile was duplicating it. The inline one is the source of truth; the overlay is gone.',
      'NEW **Element-115 — Pack-a-Punch chamber swirl on primary CTAs** — every `.btn-chrome.bg-accent` now reveals a rotating conic gradient (cyan→violet→cyan→violet, the actual PaP chamber color cycle) on hover + active. Spins faster on active (0.7s vs 1.4s). Reads as "the button is being pack-a-punched".',
    ],
  },
  {
    version: '0.1.84',
    date: '2026-05-13',
    highlights: [
      'UX **Theme expert-designer pass** — every-first-card overuse killed across 4 themes. Each theme now anchors its signature mark to exactly ONE surface where it makes brand sense: Adventure Time hat → Dashboard hero (card actually *wears* the hat — brim sits flush across the top edge, dome covers full card width, bear ears extend up), Akatsuki cloud → Asta apply card (Asta = "Daybreak push", Akatsuki literally = "Daybreak"), Element-115 Mc·Moscovium tile → Pricing $115 VIP card (the lore tie is literal — Element 115 is the substance AND the price), DMC Ebony & Ivory → Asta apply card. Three new class hooks (`theme-stage-hero` / `theme-stage-pricing` / `theme-stage-asta`) replace the brittle `:first-of-type` targeting.',
      'UX **DMC Ebony & Ivory pistols re-drawn anatomically** — were flat rectangles, now full M1911 silhouettes with slide serrations, front + rear sights, cocked hammer, trigger inside trigger guard, and grip engravings reading "FOR TONY / REDGRAVE" (Dante\'s original DMC3-anime alias). Ebony: black slide + ivory engraved grip; Ivory: bone slide + black grip. Mirrored to form a proper X-cross. Red muzzle-dot on each. Subtle recoil-twitch animation every 5.5s.',
      'UX **Akatsuki cloud + Sharingan watermark redesigned** — cloud SVG now uses a radial crimson→deep-red gradient with proper stroke highlights instead of flat fill, drop-shadow grounds it on the card surface, slow 9s float loop. Background tile redrawn at 360px so the watermark crests are visible. Katakana watermark in the bottom-right replaced with a **spinning Sharingan tomoe wheel** (three commas around a black pupil, 22s rotation, drop-shadow glow) — same name-recognition hit, more on-brand mark. Crow flock pruned from 3 to 2 (cleaner read).',
      'UX **Element-115 Mc tile glow-up** — bigger (84×84 vs 56×56), radial-gradient cyan→Pack-a-Punch violet background, atomic mass `[288]` + tiny "HIGHLY RADIOACTIVE" subscript added. Pulses scale + glow every 4.5s like an actual sample emitting. Periodic-table aesthetic is locked in. Vial in bottom-left of viewport stays as-is.',
      'UX **Adventure Time card-wearing-the-hat structure** — Dashboard hero now has the Finn bear-hat as a structural element rather than a sticker. SVG uses `preserveAspectRatio=\'none\'` so the hat stretches exactly to the card\'s width on any screen size. Dark band at the brim base sits flush across the top border. Inner top-edge shadow on the card sells "the hat is sitting ON me". Slow bob loop for "alive" feel.',
    ],
  },
  {
    version: '0.1.83',
    date: '2026-05-13',
    highlights: [
      'NEW **USB pinnacle tweak** (`peripherals.usb.coalescing-disable-pinnacle`) — seven HKLM registry writes in a single UAC batch that kill USB Selective Suspend across three driver layers (`Services\\USB`, `Services\\usbhub\\Parameters`, `Services\\Usbhub3\\Parameters`), boot-start the HID service (`Services\\hidserv` `Start=0` so HID is loaded before login), and raise IRQ priority on mouclass / kbdclass / HidUsb to `1`. The PC-Tuning + Calypto canonical input-lag stack — ~0.5-1ms measurable on LDAT. AC-safe across Vanguard / EAC / BattlEye / VAC. Snapshot-backed revert. Catalog total now 100 tweaks. Reboot required.',
      'NEW **NVIDIA Profile Inspector one-click `.nip` profiles** — four hand-crafted profiles bundled in `public/nvpi-profiles/` (Fortnite pinnacle, Valorant, CS2, Apex Legends) with every setting ID + value verified against [Orbmu2k\'s `NvApiDriverSettings.h`](https://github.com/Orbmu2k/nvidiaProfileInspector/blob/master/nvidiaProfileInspector/Native/NVAPI/NvApiDriverSettings.h) — no guessed IDs, no driver-version drift risk on the stable settings we ship. Fortnite pinnacle is the differentiator: 14 settings including **Threaded Optimization = OFF** (the UE5 main-thread stutter fix that pros gatekeep). NVPI → File → Import → Apply.',
      'NEW **CPU degradation probe (WHEA + active-degradation)** — the existing Intel microcode card on `/diagnostics` now reads WHEA-Logger event count over the last 30 days via PowerShell shell-out and surfaces a new `active-degradation` verdict tier when >5 WHEA events appear on a 13/14-gen K-class chip (the canonical clock-tree degradation fingerprint). Four states surfaced: 🚨 Active Vmin Shift degradation · ⚠ Microcode below floor · ✓ At floor + quiet · hidden for non-affected chips.',
      'NEW **Monitor firmware reminder card** on `/diagnostics` — reads EDID via `root\\wmi → WmiMonitorID`, identifies each panel\'s vendor (LG / Samsung / ASUS / MSI / Dell / AOC / Acer / HP / BenQ / Philips / ViewSonic / ZOWIE / Razer / Alienware) by 3-letter PNP code, surfaces manufacture year + week + age, and deep-links to the vendor\'s required firmware tool. Amber-flags panels 2+ years old with no firmware check on record.',
      'NEW **Adventure Time theme** — 7th profile in the picker. Finn-blue + PB-pink + BMO-teal + candy-night palette, Fredoka rounded cartoon headings, animated parallax twinkle background (six layered radial-gradients), and a Finn bear-ear hat perched on the top-right corner of the first card every page (tilts -6° on hover). BMO-teal input focus rings. Bouncy card hover + PB-pink CTA shadows.',
      'UX **CPU pinning simplified** — `Game core pinning` section on `/settings` cut 3-paragraph explanation to 1 line; auto-detects your CPU (Intel hybrid / AMD X3D multi-CCD / AMD X3D single-CCD / AMD multi-CCD non-X3D / AMD single-CCD / Intel pre-12th gen) and shows two big one-click presets: **Max Performance** (narrower cores, every last ms) and **Stable + Perf** (broader cores, recommended default). Each preset has a 1-sentence "why these cores" description right above the button.',
      'UX **Themes beefed up (DMC + Element-115 + Akatsuki)** — DMC theme now has Ebony & Ivory crossed pistols on the first card, drifting red orbs across the background, "SSS" stylish-rank watermark with throb. Element-115 has an animated liquid divinium vial in the bottom-left that cycles fill over 10s + a periodic-table Mc·115 tile on the first card. Akatsuki has a proper red-cloud SVG watermark replacing the old radial-gradient blobs, three of Itachi\'s crows drifting across the top, a big crimson cloud on the first card, アカツキ katakana watermark, and a Sharingan focus-pulse on cards.',
      'UX **Asta page reframed** — "Manifesto" → "The Creed". Philosophy rewritten in our-gen voice. New animated anti-magic crimson-flicker text effect on the headline (cycles drop-shadow every 4.5s). `tap the $8 price 5x` references updated to `tap the $115 price 5x` to match current launch pricing in three locations.',
      'UX **CrashBoundary + Help section** — recovery card now offers "Report on Discord" alongside Reload App + Diagnostics. New `Help & bug reports` section on `/settings` with Discord CTA + crash log location doc + Restore Point pointer.',
      'UX **Dashboard reordered** — `HowItWorks` + `QuickStart` hoisted above downstream sections so first-time users see the value framing before the gauges + recommendations.',
      'UX **`?cant tell` status clarified** — script-based tweaks (PowerShell scripts that clear caches, BCD edits that need admin to read) now render as `◇ script · not pre-checkable` with a tooltip explaining the snapshot still captures pre-state so revert works either way. Line-item details now name *what* can\'t be told instead of just `?`.',
      'NEW **Three research guides shipped** — `/guides → Hall-Effect keyboard tier list (2026)` (Wooting 80HE / 60HE+ vs Apex Pro Gen 3 vs Drunkdeer G75 vs Endgame KB65HE; per-game actuation + rapid-trigger settings; software comparison; pro adoption rates). `/guides → RAM tightening — copy-paste BIOS recipes per IC` (DDR4 + DDR5 SAFE Buildzoid/DRAM-Calc tables for B-die / Hynix A-die / M-die / DJR / CJR / Micron Rev.E; 5-step recipe-application flow; RAM Advisor card IC pills now hot-link to it). `/guides → NVIDIA Profile Inspector` rewritten from broken-link Calypto reference to inline values + one-click `.nip` downloads.',
      'BUG-FIX **NVPI guide had a dead repo link** — `github.com/Calyptotech/CalyptoNVPIPresets` is 404. Guide rewritten from import-a-stranger\'s-file to verified-inline-values approach + the bundled `.nip` profiles above.',
      'BUG-FIX **Markdown renderer didn\'t support `[links](url)` or fenced code blocks** — 9 research guides had unclickable URL text. Renderer (`src/lib/md.ts`) now emits `<a href target=_blank rel=noopener noreferrer>` for `[text](url)` and `<pre><code>` for ` ``` ` fences. Affects every guide in `/guides`.',
      'BUG-FIX **Fortnite settings reset after applying catalog tweaks** — Fortnite rewrites `GameUserSettings.ini` from its encrypted cloud profile on every launch. Fix hoisted to the top of the Fortnite Pro Settings guide: `attrib +R "$env:LOCALAPPDATA\\FortniteGame\\Saved\\Config\\WindowsClient\\GameUserSettings.ini"` (read-only flag stops Fortnite from overwriting). Plus a new Cosmetics section correcting the "default skin = lowest delay" folklore — top pros run their preferred skins; the FPS cost lives in animated wraps + particle back blings + heavy-VFX skins, NOT the basic mesh.',
      'BUG-FIX **XGS-PON monitor card timeouts had thin recovery copy** — when discovery fails (typical on Frontier / AT&T / Verizon installs where the stick is firewalled), the card now lists per-ISP router-side ONU info paths (Calix Gigaspire / Nokia Beacon / AT&T BGW320 / Frontier eero / Verizon CR1000A) so users have somewhere to look.',
      'CONTENT **Grind cards expanded with scene narrative** — Veno (random hall-effect-keyboards generic line removed), Clix (famous 4th places + the cheated-by-teammate narrative + Globals Supernova POI trios dud + WonKeeland duos dud + "big shitter" rep + "best CC at his bracket" framing), Bugha (the heavy-sniper World Cup refresh, VOD-learner habits, 0-ping Dallas year lease, missed Summit LAN then 2nd at div cup), Khanada (confidence-as-delusion-as-weapon, DreamHack Sweden conning Janniz off spawn + "SHIT ON" callout, near-perfect FNCS qualification record).',
      'CONTENT **Discord low-FPS guide leads with Discordmaxxer + Tournament Mode** — the sibling-suite client with hardware-accel/overlay/streamer-mode all bundled into one switch beats stock-Discord four-toggle manual flow.',
    ],
  },
  {
    version: '0.1.82',
    date: '2026-05-12',
    highlights: [
      'NEW **Disable RGB control apps at startup** — single tweak sweeps Run / RunOnce keys across HKCU + HKLM (incl. WOW6432Node) **and** Windows scheduled tasks, matching ~25 keywords across every major RGB vendor: Asus Aura / Armoury Crate, Corsair iCUE, MSI Mystic Light / MSI Center, Gigabyte RGB Fusion / AORUS, Razer Synapse, Logitech G HUB, T-Force Blitz, NZXT CAM, EVGA Precision X1, Cooler Master MasterPlus, OpenRGB, SignalRGB, OMEN Lighting Studio, AlienFX. Pre-state stashes to `%LOCALAPPDATA%\\\\optmaxxing\\\\backups\\\\rgb-autostart-stash.json` so revert restores every Run-key value byte-for-byte and re-enables every disabled task. The apps still launch on demand — they just don\'t auto-spawn at login. Real DPC + USB-polling tax recovery (iCUE + Synapse are the documented worst offenders).',
      'NEW **/guides/rgb-shutoff — turn LEDs off persistently, no software running** — companion articleware to the new tweak. Opens with the honest claim audit (LEDs themselves don\'t cause measurable input delay; vendor software polling does), then the T-Force RAM-specific save-to-flash workflow (install Blitz → set black → Save to Flash → uninstall — LEDs stay off forever), per-vendor BIOS RGB toggle paths (ASUS / MSI / Gigabyte / ASRock), GPU / AIO / peripheral save-to-flash playbooks, OpenRGB fallback with explicit "don\'t run during ranked" anti-cheat caveat, and the unplug-the-header last resort.',
    ],
  },
  {
    version: '0.1.81',
    date: '2026-05-11',
    highlights: [
      'NEW **VIP code subscription + product-scope schema (v0.6)** — the shared vip-worker now reads per-code metadata (tier, scope, durationMs) from KV, written at mint time by the new `/gen` / `/om` / `/33` slash commands in the Maxxtopia tickets-worker. OM lifetime codes (scope="om") get rejected if claimed via Discordmaxxer; DM subscription codes (scope="dm") get rejected if claimed via Optimizationmaxxing; founder codes are scope="both" and work for both products. Time-bound subscriptions (monthly/annual) get an expiresAt timestamp at first claim — local binding cache auto-drops to FREE once we\'re past expiry, no network round-trip needed.',
      'BACKEND **client sends `product: "om"` on every /claim** — the worker uses this to enforce code scope. Legacy codes minted before the schema upgrade have no scope metadata; the worker treats them as scope="both" so old codes still work everywhere.',
      'BACKEND **claim response carries `tier`, `expiresAt`, `scope`** — the WorkerJson + ClaimResult structs now propagate these through. New status codes surfaced: "scope-mismatch" (403 — wrong product) and "expired" (410 — subscription elapsed).',
    ],
  },
  {
    version: '0.1.80',
    date: '2026-05-11',
    highlights: [
      'NEW **Maximize HDMI / monitor refresh rate** — single-click tweak that walks every attached display, queries the highest refresh rate Windows says is supported at the current resolution, and locks it in. Native ChangeDisplaySettingsExW Win32 call from Rust — **no UAC prompt** (per-user setting), instantly reversible from /diff, idempotent (a re-apply on an already-maxed monitor is a no-op). Two-phase TEST → APPLY guard so a cable / EDID that can\'t actually handle the requested mode is rejected cleanly instead of dropping the display off-signal. The most common cause of "I bought a 240Hz monitor and it\'s only running at 60Hz" is Windows defaulting to a lower mode after a driver swap; this nukes that in one click. Categorized under display, free tier, AC-safe across all anticheats.',
      'NEW **DisplayRefresh engine action** — fifth TweakAction variant (after RegistrySet / RegistryDelete / BcdeditSet / PowershellScript / FileWrite). First non-registry/non-script native Windows API call in the engine. Pre-state captures the original mode of every matched display per device, so the revert path replays exactly what you had before — even if you applied across multiple monitors with mixed refresh rates.',
    ],
  },
  {
    version: '0.1.79',
    date: '2026-05-11',
    highlights: [
      'BUG-FIX **External links did nothing inside the desktop app** — every "open Discord / pon.wiki / liquipedia / mailto" link in the app was a silent no-op in the Tauri webview because window.open()/<a target="_blank"> calls get swallowed unless explicitly routed through the shell plugin. plugin-shell was already a dependency + permission was already in capabilities/default.json — but no code actually imported it. Fix: new openExternal() helper in lib/tauri.ts, swapped at every window.open callsite (sidebar M, sidebar per-product items, Pricing ticket button, VIP redemption Discord-link button, Suggest-tweak email button). Plus a global anchor interceptor in App.tsx that catches ALL 32 `<a target="_blank">` links across the catalog without touching their JSX — pon.wiki, liquipedia, exen.sh, github, /research links, etc. all open in the system browser now.',
      'BUG-FIX **Detect Stick "show per-URL attempts" expander was empty** — the v0.1.77 discovery script used `ForEach-Object -Parallel`, which is **PowerShell 7+ only**. Windows ships PS 5.1, so on stock rigs the param was unknown, the pipeline errored, $results was $null, and the attempts list rendered empty — making it look like nothing was tried. Rewrote as sequential probes (5 candidates × 2s timeout = max 10s, but short-circuits on first success — typically 2-4s). Plus: if the script still ends up returning zero attempts in the future, we surface stderr (or the raw stdout) as a single diagnostic pseudo-entry so the expander always shows *something*.',
      'BUG-FIX **LibreHardwareMonitor probe "argument drive is null"** — Tauri\'s resource_dir() returns Windows extended-length paths with the `\\\\?\\` prefix in installed (NSIS) builds. PowerShell\'s `Split-Path` can\'t parse the prefix → returned null → `Join-Path null` errored → LHM never loaded → fell back to ACPI sensors with the LHM-failed banner shown. Fix: strip the verbatim-prefix in Rust (lib.rs::strip_verbatim_prefix) AND swap `Split-Path $DllPath` for `[System.IO.Path]::GetDirectoryName($DllPath)` in read_sensors.ps1 (handles both path styles). Belt + suspenders so future Tauri path-handling changes don\'t reopen this.',
      'UX **Post-apply "next steps" banner** — once you\'ve applied ≥ 5 tweaks, a gold-tinted card surfaces above the Tweaks list pointing at the three highest-leverage things that live OUTSIDE the catalog (because they\'re external tools or BIOS-tier articleware): NVIDIA Profile Inspector, Standby memory cleaner, SCEWIN / BIOS tuning. Each links into the matching /guides article. Dismissible — comes back after 30 days in case you install a fresh tweak pack and want a reminder. Fixes the "applied everything → moved on → never explored guides" drop-off.',
      'UX **Admin-prompt explainer above the Tweaks list** — single line above the catalog telling first-time users that *some tweaks need admin*, Windows pops a single UAC dialog when you click Apply, and click Yes to run the whole batch in one shot. Plus a reminder that every tweak is reversible from /diff. Combined with v0.1.78\'s HKCU\\Software\\Policies routing this finally gives standard-user friends a smooth first run.',
    ],
  },
  {
    version: '0.1.78',
    date: '2026-05-10',
    highlights: [
      'BUG-FIX **VIP redemption "wrong code or fingerprint" on standard-user PCs** — the worker round-trip happens via PowerShell + Invoke-WebRequest, which on un-patched Windows 10 LTSC / older 5.1 builds defaults `ServicePointManager.SecurityProtocol` to SSL3+TLS 1.0. Cloudflare flat-out rejects sub-1.2 → claim died with "Could not create SSL/TLS secure channel" and we silently fell through to the offline HMAC verify (which only works for the older HWID-bound code flavor). Now: script forces TLS 1.2+ via `-bor [Net.SecurityProtocolType]::Tls12` before the request. Also: the fail card now exposes a "what failed" details pane (online-status + worker-error + offline-HMAC outcome) so you can paste the exact diagnostic into a DM instead of paraphrasing.',
      'BUG-FIX **"create_subkey access is denied" when applying tweaks as a standard user** — three catalog tweaks (Edge background mode, Bing search-box suggestions, Cloud-content consumer features) write to `HKCU\\Software\\Policies\\*`, which Windows hardens with an admin-only ACL even though it lives under HKEY_CURRENT_USER. The engine was running them in-process unelevated → instant access-denied. Now: `requires_admin()` flags every `HKCU\\Software\\Policies\\*` action so they route through the existing UAC batch (one prompt). Side benefit: the in-process registry path now translates raw winreg PermissionDenied into an actionable message ("relaunch as administrator") instead of bare "create_subkey ...: Access is denied".',
    ],
  },
  {
    version: '0.1.77',
    date: '2026-05-10',
    highlights: [
      'NEW **🔍 Detect stick auto-discovery for the XGS-PON ONU monitor** — new button next to the URL input fires off parallel HTTPS probes against the 5 well-known stick management URLs (192.168.11.1, 192.168.1.252, 192.168.100.1, 192.168.5.1, 10.0.0.1 — the documented endpoints across 8311 firmware / Hisense / BFW / pfSense-bridged setups). 2-second timeout per candidate, all fired in parallel via PowerShell ForEach-Object -Parallel. First HTTP-200 wins → URL auto-fills + an immediate poll fires so you see metrics with one click instead of three.',
      'BETTER EMPTY STATE **for users without a stick** — if Detect finds nothing, surface a clean "no stick detected on your subnet" message + a collapsible per-URL diagnostic showing exactly which IPs we tried + how long each took + what error each returned. Two clear paths follow: "don\'t have one? expected" vs "do have one? see pon.wiki for routing".',
      'Lifts the manual setup floor for the ~10% of users who DO have a stick: previously they had to look up + paste the right URL by hand; now Detect fills it for any of the 5 documented configurations.',
    ],
  },
  {
    version: '0.1.76',
    date: '2026-05-10',
    highlights: [
      'UX **One-click "Update task" banner for the standby cleaner** — v0.1.74 fixed the PowerShell-window flash by switching to a `wscript.exe` shim, but existing scheduled tasks created by v0.1.63-v0.1.73 still had the OLD direct-PowerShell command stored in their /TR field. Required users to manually Uninstall→Install via the Settings UI to pick up the new launcher. Now: Settings page detects on mount whether the existing task is using the old format (parses `schtasks /Query /V /FO LIST` for the Task To Run line + Repeat interval), and surfaces a yellow ⚡ banner above the standby card with a single "Update task" button. One UAC prompt, same interval preserved, banner disappears once re-registered. v0.1.74 + v0.1.75 users can now skip the manual dance.',
    ],
  },
  {
    version: '0.1.75',
    date: '2026-05-10',
    highlights: [
      'BUG-FIX **XGS-PON ONU stick error message readable** — when the stick was unreachable, the surfaced error included the entire PowerShell script body wrapped in Write-Error\'s verbose context formatter. Underlying error was a clean "The operation has timed out" but it got buried inside ~10 lines of script-body-as-context noise. Swapped `Write-Error $_.Exception.Message` for `[Console]::Error.WriteLine($_.Exception.Message)` — clean stderr write, no script-body wrapper. Now you see "The operation has timed out" + the helper "you don\'t have one? ignore this card" copy, not a wall of script.',
    ],
  },
  {
    version: '0.1.74',
    date: '2026-05-10',
    highlights: [
      'BUG-FIX **Standby cleaner no longer flashes a console window every interval** — the scheduled task ran `powershell.exe -WindowStyle Hidden` directly, but PowerShell can only hide the window AFTER it first paints. Task Scheduler triggered the paint, then PowerShell saw the flag too late → 100-300ms flash every 5 minutes (or whatever interval you picked). Fix: wraps the call in a tiny `wscript.exe` + `hide_launcher.vbs` shim. wscript is windowless from start, the .vbs spawns PowerShell with `SW_HIDE` so there\'s nothing to flash. **You need to re-install the cleaner once after upgrading** — Settings → Standby cleaner → Uninstall, then Install again. Existing scheduled tasks created by v0.1.73 and earlier still use the old direct-powershell command and will keep flashing until re-registered.',
    ],
  },
  {
    version: '0.1.73',
    date: '2026-05-10',
    highlights: [
      'BUG-FIX **Bufferbloat probe** — previous PowerShell used `Start-Job` for the parallel download, then `Wait-Job | Receive-Job | Select-Object -Last 1` to grab the byte total. Two failure modes baked in: (1) Receive-Job returns the FULL pipeline output of the job, not just the function return — Select-Object -Last 1 would grab whatever was written last (often $null or a stream object), giving us 0 bytes + corrupted JSON; (2) Start-Job spawned a fresh PowerShell process per call, ~1.5s of pure overhead. Rewritten as single-process: HttpClient.GetAsync with ResponseHeadersRead + chunked Read in the foreground, ping every ~700ms during the read loop. Deterministic timing, deterministic output, surfaces script-side errors back to the UI ("HTTP 503", "GET timed out") instead of going blank.',
      'UX **XGS-PON ONU stick monitor** — clarified the card is niche (XGS-PON SFP+ stick users only). "Couldn\'t reach the stick" error message now distinguishes between "you don\'t have one — ignore this card" vs "you do have one — here\'s the troubleshooting" with a link to pon.wiki. Most home users don\'t have an 8311 stick; the error was reading like a bug instead of "not your situation".',
      'CONTENT **Game core pinning explanation expanded** — the /settings card now explains in plain English what CPU Sets do (run game on these cores, everything else on the OTHER cores), why it beats legacy affinity masks (real reservation, not just constraint), and adds a recommended-for-Fortnite section: P-cores only on Intel hybrid (E-cores hurt UE5), CCD0 only on AMD X3D (cross-CCD latency murders Fortnite), "all" fine on non-X3D Ryzen + Intel non-hybrid. "Bottom half" preset is the right default for most competitive rigs.',
      'CONTENT **Auto-pin daemon explanation expanded** — same plain-English treatment + Fortnite-specific 4-step setup: add the FortniteClient quick-pick → pick cores per CPU class (P-cores on Intel hybrid, cores 0-7 on X3D, all on non-X3D Ryzen, all on Intel non-hybrid) → flip daemon ON → launch normally. Verify via Task Manager → Details → Set affinity.',
      'BRAND **Discordmaxxer logo refreshed** — the suite-rail logo on the left was the old white silhouette mark. Swapped for the current horror-Clyde primary mark (with bullet holes) — same one shipping in the discordmaxxer client itself. Also updated on maxxtopia.com.',
    ],
  },
  {
    version: '0.1.72',
    date: '2026-05-10',
    highlights: [
      'CONTENT **/grind cards expanded** — Khanada / Reet / Clix all rewritten with cited, current facts.',
      '**Khanada** — added the 1st-place finish at **FNCS 2026 Major 1 NA West Grand Finals** with VicterV (Dignitas duo, 160 points clear of 2nd, $30K each, two Victory Royales en route) per Sportskeeda + Liquipedia event log.',
      '**Reet** — career bag $400,680 across 100+ tournaments (Esports Earnings); biggest single payout $45K at FNCS Major 2 2024 NA Grand Finals (2nd with Ritual). Two outright NA West FNCS wins (C2S8 + 2021 Grand Royale). Documented mouse + binds via ProSettings: Logitech G Pro X Superlight 2 @ 800 DPI, 6.4% sens.',
      '**Clix** — added the 2024 Forbes 30 Under 30 (youngest member) credential, the business stack (Dr3amin apparel / Clix Creative UEFN studio / co-owns XSET), and the recent FNCS placements: 2nd at FNCS Major 2 2025 NA Central ($25.5K), 4th at Major 1 + Major 3 2024 NA ($30K each), 3rd at Major 1 2025 NA Central ($17K). Career-biggest single payout $112,500 from 2019 World Cup Solo Finals at age 14.',
    ],
  },
  {
    version: '0.1.71',
    date: '2026-05-10',
    highlights: [
      'BUG-FIX **GPU spec detection now survives capture-card / driver-reload edge cases** — `Win32_VideoController` can return rows where the only display device is "Microsoft Basic Display Adapter" (during a driver reload), or a capture-card-registered display (Elgato / AverMedia). Previous filter rejected all of those, blowing up spec detection with "no usable Win32_VideoController row found" even though there WAS a row OM could have used. Added a fallback path: if the strict filter empties everything, accept the largest non-empty row. Also: better error when WMI returns 0 rows ("WMI service likely sick — `net stop winmgmt /y && net start winmgmt`").',
      'CONTENT **/grind cards rewritten — Bugha, Reet, Clix, Th0masHD** — stripped unverified superlatives ("best in world", "best aimer per scene consensus", "most-watched arena pro") and kept only citation-backed facts. Bugha = Solo World Cup champion 2019 + the FNCS Major 1 DQ + Epic\'s reversal (cited). Reet = bind layout from specs.gg. Clix = ProSettings + duelmasters.io routine. Th0masHD = Virtus.pro long tenure + Liquipedia event history. Shorter cards, all sourced.',
    ],
  },
  {
    version: '0.1.70',
    date: '2026-05-10',
    highlights: [
      'BUG-FIX **"Apply All" silent skip-on-failure** — every elevated batch (HKLM / BCD / PS / FileWrite-to-admin-path) was joined with cmd.exe `&&`, which is **short-circuit**: the first command that exited non-zero silently skipped every command after it. Diggy hit this with 50+ HKLM tweaks queued — one tweak hits a Group Policy lock, the remaining 30+ silently no-op, audit shows them as "would change" because they were never applied. Fix: write a per-line `.cmd` script to TEMP, run each line independently, log failures, exit code = failure count. Caller surfaces "X of Y commands failed — first few:" instead of silent skip. Side benefit: eliminates cmd.exe\'s 8191-char arg limit which the "Apply All" path was approaching.',
      'CONTENT **/grind Khanada card** — removed the controller-player labeling per Diggy. Card now leans on his actual durable credential: long-tenured top-tier across multiple chapter resets — staying competitive through three chapter overhauls (each resets meta + mechanics) is the rarer credential than peak skill in any one meta.',
      'CONTENT **/guides reordering** — advanced + highest-leverage guides at the top (NVPI / SCEWIN / BIOS-per-chipset / tournament compliance / DSCP router companion / latency budget / standby cleaner). High-impact basics next (Reflex / AMD-Intel / per-game Windows / Fortnite + Valorant pro settings / mice / grind layer / gear). Niche + troubleshooting last (WinRing0 AV / Discord low-FPS / browsers / lightweight distros).',
      'CONTENT **NVCleanstall step-by-step in Toolkit Driver Advisor** — replaced the 1-paragraph mention with a 6-step numbered guide: which driver to pick, which components to keep vs strip (Display + PhysX + HD Audio if HDMI), which Tweaks to flip on (telemetry off, Ansel off, HDCP off, Perform Clean Install on), and the chained NVPI step. Stripped install drops idle RAM 80-150 MB + kills GFE background services.',
    ],
  },
  {
    version: '0.1.69',
    date: '2026-05-10',
    highlights: [
      'HOTFIX **App-launch crash fix** — v0.1.67 panicked on every startup at `auto_pin.rs:107` ("there is no reactor running") because the v0.1.66 daemon scheduled itself with `tokio::task::spawn` from inside Tauri\'s synchronous `setup` closure, before the tokio runtime came up. Now uses `tauri::async_runtime::spawn`, which is safe to call from any context. Crash logged at `%LOCALAPPDATA%\\\\com.maxxers.optimizationmaxxing\\\\crashes\\\\` if you want to verify the boot loop matches.',
      'CI-FIX **NSIS installer hook now committed** — `installer-hooks.nsh` was referenced by `tauri.conf.json` but never staged in the v0.1.68 attempt, so CI failed at the bundling step ("system cannot find the file specified"). Hook itself wipes the per-user IconCache.db on install/uninstall via `ie4uinit.exe -ClearIconCache` so upgrades don\'t inherit a stale Start-Menu icon. v0.1.68 release was draft-only — no artifact ever shipped — so this is the first downloadable build with the boot-crash fix.',
    ],
  },
  {
    version: '0.1.67',
    date: '2026-05-10',
    highlights: [
      'CONTENT **/grind Veno card** — 5th verbatim quote added per Diggy: **"Fuck off the region nigga, this is my region boy!"** Said at the **2026 Esports World Cup playing on EU with Curve** (2026-05-08). Cross-region history made literal — the NA-based, EU-origin pro defending his territorial claim on the same EU scrim ladder where he started his career.',
    ],
  },
  {
    version: '0.1.66',
    date: '2026-05-10',
    highlights: [
      'NEW **Per-game-name auto-pin daemon** — the v0.1.65 click-to-pin gets a daemon. New section in /settings (below click-to-pin): add rules for {processName, cores}, toggle daemon ON, every N seconds (default 5) the Rust-side polling task watches for matching game processes and pins them via SetProcessDefaultCpuSets. Set-and-forget. Config persists to %LOCALAPPDATA%\\\\optmaxxing\\\\auto-pin.json across app restarts. UI surfaces last-poll timestamp + currently-pinned PID list (live, refreshes every 5s while running).',
      'New Rust module **auto_pin.rs** — long-running tokio task spawned at app startup. Static CONFIG + STATUS via parking_lot::Mutex + OnceLock. Uses sysinfo to enumerate processes by name. Tracks pinned PIDs to avoid re-pinning + drops dead PIDs from tracking each cycle. 3 new Tauri commands: auto_pin_status / auto_pin_get_config / auto_pin_set_config.',
      'Quick-picker UI ships common-game presets (Fortnite / Valorant / CS2 / Apex / OW2 / Warzone) with their canonical .exe names plus a "+ custom" prompt for anything else. Per-rule core picker reuses the same per-core toggle UI as click-to-pin.',
      'No UAC needed for the daemon — sysinfo + OpenProcess(PROCESS_SET_INFORMATION) work unelevated as long as the game wasn\'t launched with elevated privileges itself. Anti-cheat-safe: same SetProcessDefaultCpuSets path as v0.1.65.',
    ],
  },
  {
    version: '0.1.65',
    date: '2026-05-10',
    highlights: [
      'NEW **Game core pinning (CPU Sets API)** — section in /settings. Modern Windows API (`SetProcessDefaultCpuSets`, Win10 1709+) — categorically better than legacy affinity masks because the scheduler treats off-set cores as unavailable for the pinned process AND prefers them for everything else. Net effect: your game gets cores effectively reserved instead of just constrained. UI: per-core toggle picker + presets (bottom half / top half / last 4 / all) + "Pin foreground game" button (we grab GetForegroundWindow → PID → SetProcessDefaultCpuSets) + active-pins list with per-pin "clear" buttons. Pin survives in OS scheduler until process exits.',
      'NEW Rust module **cpusets.rs** — wraps GetForegroundWindow / GetWindowThreadProcessId / OpenProcess / SetProcessDefaultCpuSets / GetModuleBaseNameW. Four new Tauri commands: cpu_set_info / cpu_pin_foreground / cpu_pin_pid / cpu_clear_pin.',
      'CONTENT **AC matrix audit pass round 2** — 12→18 tagged tweaks. Game-specific IFEO priority tweaks tagged explicit safe (process.fortnite.priority-high → eac/epic_ac safe; process.valorant.priority-high → vanguard safe; process.cs2.priority-high → vac/faceit/esea safe). Universal-safe v0.1.62 tweaks tagged across all 7 ACs (display.mpo.disable, network.tcp.ack-nodelay, network.qos.dscp-tag) so users see green pills. Catalog v1.8.1 → v1.8.2.',
      'Per-game-name auto-pin daemon DEFERRED to v0.1.66+ — current pinning is one-shot click-to-pin per game launch. Surviving relaunch needs a polling daemon that watches for game-process names and pins automatically.',
    ],
  },
  {
    version: '0.1.64',
    date: '2026-05-10',
    highlights: [
      'NEW **Tournament Mode** — temporal AC compliance toggle on /asta. Pick a game, set a match-start time, choose buffer minutes (default: revert at T-5min, restore at T+30min). At T-N: batch-reverts every applied tweak the chosen game\'s anti-cheat would flag. At T+M: re-applies the same set. Survives app restarts via localStorage. Polled every 15s. Removes the manual 5-min ritual most pros do before every Vanguard / BattlEye scrim. Preview panel shows exactly which tweaks will be reverted before you commit.',
      'CONTENT **Per-AC matrix audit pass** — 9 new tweaks tagged (3 → 12 total). Risk-tagged: cpu-mitigations.disable-DANGER (vanguard/battleye/faceit/esea risk), exception-chain-validation.disable (vanguard/faceit), global-timer-resolution.allow (battleye), useplatformclock.disable (battleye), disabledynamictick.yes (battleye). Safe-tagged so users see the green pill: cs2.autoexec.optimize (vac/faceit/esea safe), apex.videoconfig.optimize (eac safe), fortnite.engine-ini.optimize (eac/epic_ac safe), fortnite.gus-ini.competitive (eac/epic_ac safe). Catalog v1.8.0 → v1.8.1.',
      'Tournament Mode reads anticheatCompatibility first; falls back to tournamentCompliance[game] if no per-AC verdict. So even untagged tweaks with a tournamentCompliance entry still get reverted correctly when the user activates the mode.',
    ],
  },
  {
    version: '0.1.63',
    date: '2026-05-10',
    highlights: [
      'NEW **Background standby cleaner** — integrated. New section in /settings: ONE UAC prompt registers a Windows scheduled task that calls `NtSetSystemInformation(MemoryPurgeStandbyList)` every 1/2/5 minutes. Same syscall RAMMap (Sysinternals) and Wagnard\'s ISLC use. Anti-cheat-safe: no driver, no kernel hooks, no game-process injection. PowerShell does the syscall via inline C# P/Invoke + EnablePrivilege(SeProfileSingleProcessPrivilege). After install, task runs silently on schedule. UI surfaces last-cleaned timestamp + "Run now" button + log file path. Removes the need for ISLC-as-3rd-party-tool that the v0.1.62 standby guide pointed users to.',
      'NEW **Per-anti-cheat compatibility matrix** — schema groundwork. New `AnticheatCompatibility` type on `TweakRecord` lets us tag tweaks against Vanguard / EAC / BattlEye / VAC / FACEIT / ESEA / Epic AC independently of game-tournament compliance. `/tweaks` page gains an "Anti-cheat:" filter chip row + "hide tweaks <AC> flags" toggle. Initial tagging on the most AC-relevant catalog entries: HVCI off (vanguard/battleye/faceit risk), Hyper-V off (vanguard/faceit risk), HPET disable (battleye risk). Full audit pass to expand coverage is incremental.',
      'Standby cleaner ships the `clear_standby.ps1` resource (bundled in installer). 4 new Tauri commands: `standby_install / _uninstall / _run_now / _status`. Closes the v0.1.62 articleware-only deferral.',
    ],
  },
  {
    version: '0.1.62',
    date: '2026-05-10',
    highlights: [
      'NEW catalog tweak **MPO disable** — `OverlayTestMode = 5` HKLM. Fixes the dual-monitor / multi-display stutter that has plagued NVIDIA + Intel Arc users since 2022. Most pros run dual-monitor (game + Discord/OBS) — disabling MPO eliminates a stutter source most users never trace. Single registry value, instantly reversible.',
      'NEW catalog tweak **TCP ACK frequency + Nagle off (per-NIC)** — PowerShell script that iterates HKLM\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters\\\\Interfaces and sets `TcpAckFrequency = 1` + `TCPNoDelay = 1` on every NIC with a bound IP. Pro-circulated network tweak documented on r/CompetitiveApex for years but absent from every mainstream optimizer. Reverts cleanly via the inverse script.',
      'NEW catalog tweak **DSCP / QoS packet tagging** (VIP) — `New-NetQosPolicy` rules tag outbound Fortnite/CS2/Valorant/Apex traffic with DSCP 46 (Expedited Forwarding). The single most-gatekept network tweak in pro-circle Discords; nobody publishes guides on it. Useless without a router that honors DSCP — companion guide covers ASUS / Netgear / TP-Link / Ubiquiti / pfSense / OpenWRT setup.',
      'NEW guide **NVIDIA Profile Inspector — gatekept .nip files** — articleware on Calypto + community .nip profiles. Real 10-50ms wins via undocumented NVCP flags (Threaded Optimization OFF for Fortnite, FRL v3 mode for CS2, per-app prefer-max-performance for Valorant). Per-game callouts for Fortnite/CS2/Valorant/Apex. Tagged advanced.',
      'NEW guide **Standby memory list — silent stutter pros clean every session** — explains why pros restart their game every 2-3 hours, links to ISLC (Wagnard) + Microsoft\'s RAMMap as the proven manual paths. Integrated standby cleaner with scheduled-task elevation ships v0.1.63+.',
      'NEW guide **DSCP / QoS router companion** — per-router setup for the catalog\'s QoS tweak. Covers ASUS Adaptive QoS, Netgear Dynamic QoS, TP-Link Archer, Ubiquiti UniFi (Smart Queues / CAKE), pfSense Traffic Shaper, OpenWRT SQM. Tagged advanced.',
      'Catalog version v1.7.4 → v1.8.0 (97 tweaks total).',
    ],
  },
  {
    version: '0.1.61',
    date: '2026-05-10',
    highlights: [
      'CONTENT **/grind Veno card** — four verbatim quotes added per Diggy\'s recall: the unfiltered stream catchphrase ("We going for that #1 NIGGA"), the work-ethic line ("If you want to be able to buy things without looking at the price, you need to be able to work without looking at the clock"), the Peterbot-vs-LeBron engagement ("Is skinny Pete better than Bron all time?"), and the TKay Spider-Man reply ("Stupid question nigga"). Closes the v0.1.60 TODO marker.',
    ],
  },
  {
    version: '0.1.60',
    date: '2026-05-10',
    highlights: [
      'BUG-FIX **LibreHardwareMonitor probe** — was crashing with "argument \'drive\' is null" inside LHM\'s storage enumerator on rigs with locked BitLocker volumes / removable USB / 8+ drives. Storage subsystem is now disabled by default (we don\'t surface storage temps yet); each component\'s enable is wrapped in its own try; error context now includes the failing line. Probe survives subsystem failures instead of dying whole.',
      'BUG-FIX **Duplicate guide title** — every research article rendered its title twice (once from card metadata, once from the markdown\'s leading `# Heading`). Universal across all 16 guides. Fixed in `md.ts` — strips a leading H1 since the title is already in the card header.',
      'NEW **Auto-scroll-to-top on route change** — navigating from the bottom of `/grind` to `/hardware` no longer drops you halfway down the next page.',
      'NEW **Median-of-3 bench mode** on `/benchmark` — runs the bench 3x and uses the median per metric. ~90s but cuts run-to-run variance from ±2-4 composite points to ~±1. The right call when measuring per-tweak before/after deltas; explained inline why two consecutive single runs can disagree.',
      'CONTENT **NVIDIA Reflex guide** rewrite — added per-game settings table including Fortnite-specific "smaller delta but still positive" CPU-bound caveat; added the NVCP `Low Latency Mode` conflict warning (the kernel-of-truth behind "Reflex doesn\'t work in-game").',
      'CONTENT **Gaming mice guide** — polling rate section rewritten with explicit Fortnite-endgame warning (8K Hz polling can cost 5-15% on stacked endgames on anything below 7800X3D); LOD section expanded with per-vendor paths + 60-second test; **Finalmouse UltralightX Prophecy** added with the xpanel.finalmouse.com browser-config story; new **mouse skates** section (Tiger Arc / Corepad / Hyperglide / Hotline / X-Raypad with application tips); Boardzy added as primary skate-consensus source.',
      'NEW **/hardware → Mouse skates section** — Tiger Arc as default, Corepad for new mouse releases, Hyperglide for established models. Plus an application-tip "principle" entry (clean with iso, press 10s, wait 10min).',
      'NEW **Finalmouse UltralightX Prophecy** added to the mouse tier ladder — 33g, 8000Hz, browser-configured. The "no driver / daemon to babysit" answer.',
      'CONTENT **RAM advisor kit DB** expanded from 15 → 26 entries. Added Crucial Pro DDR5 6000 + Crucial JEDEC 5200/5600 + Ballistix MAX 4400, Patriot Viper Venom DDR5 6200 + Viper Steel DDR4 4400, TeamGroup T-Force Delta 7200, Klevv CRAS V (SK Hynix\'s own brand), ADATA XPG Lancer 6000, G.Skill Trident Z5 7200. The "we couldn\'t infer the IC" message should hit far fewer Crucial / Patriot / boutique kits now.',
      'CONTENT **/grind page rewrites** — Veno: full path (EU origin → got dropped → picked up Curve → won FNCS Major 1 NA Central with 727 pts → first ever to win EU+NA Grand Finals), Epic-Discord-toxicity-ban context, hall-effect keyboard insight. **Aussie Antics**: same depth as Peterbot now — verbatim Dignitas-interview quotes (4-year personal-training career, Halloween-2018 first-stream date, financial-runway philosophy, "more pros should look at traditional jobs" career realism). **Mongraal**: full IRL framing (Kyle Jackson, BBC News at 13, Team Secret signing), current 2025 Red Bull pickup + Jan-Feb 2026 MrSavage reunion arc — "comeback in progress" not "washed". **Bugha**: added FNCS Major 1 DQ insight (drop-calculator overlay, Epic\'s "mistake" reversal, lobby-already-full caveat). **Th0masHD**: bumped to top tier — best aimer in the game, scene rates him over Threats. **NEW EpikWhale entry**: 2019 World Cup 3rd Solo / $1.2M / NA West-on-LAN proof case + the Deyy "pissed on" historic clip + the NA-Central-with-Reet arc + recent FNCS Globals 2025 qualification with Paper + VicterV.',
      'REMOVED Faxuty, ArcoTV, The Fortnite Podcast — and the entire `podcast` GrindKind. Faxuty wasn\'t adding signal; the podcast section was filler the page didn\'t need. /grind chip filter drops the "podcasts" tab.',
    ],
  },
  {
    version: '0.1.59',
    date: '2026-05-10',
    highlights: [
      'NEW theme: **Element 115** (BO3 Zombies — proper). Cyan substance-glow primary (#3DDFE8), Pack-a-Punch chamber violet secondary (#9D4DFF), Buried candle-gold tertiary. Signature flourishes: faint runic etch on card hover, electric arc on input focus, candle-flicker on primary CTAs. Inspired by Buried + Origins + the wonder-weapon arsenal. Cinzel display serifs.',
      'Theme RENAME: `bo3` → `bumblebee`. The old "BO3" palette was Pack-a-Punch gold-on-black — that\'s bumblebee yellow, not the actual BO3 Zombies treatment. Same colorway, honest name. Existing users on `bo3` migrate transparently on next launch via profileStore rehydrate.',
      'Theme REWORK: Akatsuki dropped its Sharingan-gold accent (visually wrong for the org). Now black + crimson (#B71C1C) + Itachi-purple (#4A2C4A). Subtle red-cloud-blob background pattern. Crimson ring sweep on card hover (mimics the Akatsuki ring band). Sourced from naruto.fandom corroborated visual references.',
      'NEW: M logo on the left rail clicks → Maxxtopia Discord invite. Discordmaxxer item in the suite rail clicks → maxxtopia.com/discordmaxxer (already worked, just confirming the routing). Discordmaxxer logo updated to the current PNG mark.',
      'RENAMES: `Changelog` → `Updates` (everywhere — nav, page header, route /updates with /changelog kept as legacy alias). `Diff` → `Your Tune` in the nav. The page itself reworked with plain-language copy: "still in place" / "got reverted" / "partly in place" / "can\'t tell" instead of "on-target / drift / partial / unknown".',
      'CONTENT: /grind Peterbot section rewritten with current verified facts. **Duo: Pollo (2024 FNCS Global Champ partner, reunited 2026). Coach: Raz (Wave Esports).** Cut the previous bad take on the FNCS Pro-Am 2025 win with AussieAntics — Aussie\'s own quote was "I just focused on keeping pace", so the real story is Pete carrying, not "great pros need meta-readers". Updated rig to ZOWIE XL2566K (360 Hz + DyAC+) + GameSense Radar pad. Cut the made-up daily routine — no public sourced routine exists for Pete. Cited Codelife UPDATED Settings 2026 video.',
      'CONTENT: /hardware monitors gained DyAC+ explainer + ZOWIE XL2566K (Peterbot\'s) + XL2546K. Mousepads gutted to only what pros actually run: GameSense Radar (Peterbot), Artisan Hien Mid (Diggy\'s Fortnite pad), Wallhack Cloth (Diggy\'s daily). Dropped generic + Glorious Stealth from the recommendations.',
    ],
  },
  {
    version: '0.1.58',
    date: '2026-05-10',
    highlights: [
      'LIVE Discord — the Maxxtopia community hub is up at https://discord.gg/S78eecbWdx (67 members + growing). Pricing page CTA + Suggest-a-Tweak modal both now drop users into the real server. From there: open a TicketTool ticket in #open-ticket, Diggy DMs back the activation code after payment.',
      'New server structure: `— purchase —` category (#open-ticket + #vip-claim-help) + `— vip lounge —` category (#vip-chat + #early-access — locked to @VIP role only). VIPs get day-1 game configs + beta builds + the unfiltered version of #general.',
      'Welcome message in #welcome explains pricing per product honestly: optmaxxing one-shot lifetime ($115 launch / $180 reg) vs discordmaxxer continuous-service tier ladder ($4/$9/$17 monthly). No fake unified ladder.',
    ],
  },
  {
    version: '0.1.57',
    date: '2026-05-10',
    highlights: [
      'PRICING RESTRUCTURE — VIP is now a one-time lifetime unlock, not a $8/mo subscription. Optimization tools are structurally one-shot value (apply tweaks → done) so subscription was the wrong shape. **$180 lifetime · summer maxximization sale $115 through 2026-05-31** (Element 115, BO3 Zombies inspired — the substance that turns dead PCs into living ones). New atomic-symbol visual treatment on the VIP card with cyan glow, "Mc · 115 · Moscovium" badge.',
      'NEW launch buyer flow — Discord ticket → DM Diggy → pay via PayPal / BTC / Venmo / Cash App / whatever works → receive activation code. Card-checkout (Stripe) deferred to v0.1.58+ — TicketTool bot in Discord handles the launch round of buyers (personal touch, qualifies the buyer, lets you take any payment).',
      'Pricing copy refresh — hero now anchors against gear spend ("you paid $150 for a Superlight to gain 0.5ms — pay $115 once for 12-22ms"). VIP_FEATURES list rewritten to match actual current capability (was promising NVPI integration which is still deferred). Comparison row gains Pricing model / Per-tweak measurement / /diff audit / Day-1 game configs cells.',
    ],
  },
  {
    version: '0.1.56',
    date: '2026-05-10',
    highlights: [
      'NEW /tune page — the lazy-user one-click conversion path. Three steps, ~90 seconds: (1) Scan rig + initial Asta Bench (2) Apply every safe tweak that matches your rig under one UAC — not just top 6 like Dashboard recommendations (3) Auto re-bench + show before/after composite delta. After the apply: shows you exactly how many VIP-only tweaks you missed and the projected composite gain you left on the table. Linked from Dashboard hero CTA + nav. Game-agnostic — works for any title since the ~70 rig + Windows tweaks compound regardless.',
      'POLISH Dashboard hero now leads with "Tune now (90s)" instead of "Browse tweaks". Lazy-user path is the default path; power users still get every other route from the nav.',
      'Skipped from auto-apply: risk-4 tweaks (CPU mitigations off etc.) + tournament-breaking + high-anticheat-risk. You opt into those individually from /tweaks. Every applied tweak is one-click reversible from Settings → Restore Point.',
      'VIP-gap projection uses your previously-measured per-tweak deltas (from the per-tweak measure button on /tweaks) where available, falls back to a conservative heuristic (+0.4 low-risk / +0.9 mid-risk per tweak). Outliers capped at ±5 composite per tweak so a single noisy measurement can\'t skew the projection.',
    ],
  },
  {
    version: '0.1.55',
    date: '2026-05-10',
    highlights: [
      'NEW Asta Bench history graph — pure-SVG line chart of composite over time on /benchmark. Linear-regression trend overlay tells you "rising / flat / falling" without us editorializing. Hover any point for label + timestamp.',
      'NEW "I\'m Asta-modded" share card on /asta — Canvas-generated 1080×1080 PNG with your latest composite + before/after delta + Asta visual treatment (void bg, hairline cracks, crimson border pulse). Right-click → save → post to X/Discord. All local — nothing leaves the machine.',
      'NEW Valorant in-game pro-settings guide — Vanguard fights config-dir writes so we ship no Valorant FileWrite tweak. This is the next-best path: TenZ/yay/Demon1/aspas consensus stack (HRTF on, Improve Clarity off, frame-rate-limit at 2× refresh, full graphics low).',
      'NEW /grind entries — Khanada (controller pro), Th0masHD (EU pro/coach), Faxuty (mechanical specialist), ArcoTV podcast. Catalog grew from 8 to 12 cited sources.',
      'NEW telemetry events wired — preset.applied (with anyVip flag) + bench.composite (with labelKind for before/after/run bucketing). Closes the data-loop gap from v0.1.54.',
      'GLAMOUR Sonic + BO3 flourishes shipped — Sonic gets a 520ms speed-line sweep across .surface-card on first hover (kinetic signature). BO3 gets corner-bracket HUD frames via a new <HudFrame> wrapper, applied to RAM Advisor / DPC / VBS / Microcode cards on /diagnostics. No-op outside the matching profile.',
      'POLISH RamAdvisor unknown-IC card now ships a "hop, not a dead-end" callout with Thaiphoon Burner + community part-DB links. Was just an amber badge.',
      'DOC CLAUDE.md refreshed — replaced the v0.1.35-stale phase log with a never-rots stack/layout/release-flow doc. Per-release "what shipped" lives in changelog.ts; per-release intent lives in commit messages.',
    ],
  },
  {
    version: '0.1.54',
    date: '2026-05-09',
    highlights: [
      'NEW /hardware page — peripheral advisory with GOAT/pro/budget tier ladders for Mouse, Keyboard, Monitor, Mousepad, Ergonomics. Cited from /grind rig snapshots + ProSettings.net consensus. Aussie Antics PT background drives the ergonomics section. Append a HardwareItem to `src/lib/hardware.ts` to grow.',
      'NEW anonymous opt-in telemetry — Settings page toggle (OFF by default). Sends an anonymous device hash + which tweaks/presets you applied + your Asta Bench composite to a Cloudflare worker. Auto-fires on app.launch + tweak.applied. Different HWID salt from VIP so the two worker KVs can\'t be cross-correlated. Worker code at `telemetry-worker/` — NOT yet deployed (deploy = `wrangler kv namespace create telemetry-events` + paste id + `wrangler deploy`).',
      'NEW crash reporting — Rust panic hook + React error boundary write to `%LOCALAPPDATA%\\optmaxxing\\crashes\\<ts>__<kind>.log`. Diagnostics page now has a "Last crash" card with copy-to-clipboard for Discord support. Zero network egress — all local files.',
      'FIX (P1) per-tweak measure race — Tweaks page now disables ALL Apply/Revert/Measure buttons across the page when ANY operation is in flight. Was per-row; concurrent Apply on a different row could pollute the in-progress before/after measurement.',
      'GLAMOUR Val theme — scanline overlay (1px every 2px, dense but very low alpha) fades in on .surface-card hover. Valorant HUD signature flourish. Respects prefers-reduced-motion.',
      'GLAMOUR DMC theme — bone-gold text-shimmer keyframe across the serif h1/h2 display headings (4s ambient loop). Respects prefers-reduced-motion.',
    ],
  },
  {
    version: '0.1.53',
    date: '2026-05-09',
    highlights: [
      'NEW Fortnite GameUserSettings.ini tweak — pairs with the existing Engine.ini. Locks FrameRateLimit=240, VSync off, motion blur off, grass off, HDR output off, fullscreen-windowed mode (Fortnite\'s lowest-input-lag option since exclusive-fullscreen was removed in Ch5). VIP-gated, snapshot-backed revert. Catalog now ~96 tweaks.',
      'NEW /guides article: Fortnite — in-game pro settings. Cited consensus stack for everything that lives inside Fortnite\'s own Settings menu (the things Engine.ini + GameUserSettings.ini can\'t touch — Reflex+Boost, Performance render mode, View Distance Far not Epic, audio + replay settings). Sourced from Peterbot/Clix/Bugha/Mongraal public configs.',
      'NEW /grind page operationalized — per-pro daily routine breakdowns now expandable on Peterbot, Clix, Bugha, Aussie Antics. Morning/Afternoon/Evening/Recovery blocks instead of just philosophy quotes. Real templates kids can copy.',
      'GLAMOUR pass — every .surface-card now ships a layered diagonal accent gradient + inset hairline glow. Propagates depth across ~40 surfaces in one shot. Ring gauges get double drop-shadow for premium glow. Primary CTAs (.btn-chrome.bg-accent) get a per-theme accent → accent-dark gradient layered on top of the chrome trim.',
      'FIX UpdateBanner re-nag — "later" now persists per-version in localStorage so a dismissed v0.1.53 banner doesn\'t reappear on every app launch. New release wipes the suppression so genuine upgrades still surface.',
      'FIX Asta easter egg — 5-tap window on Pricing $8 was accumulating clicks across multi-minute gaps and triggering the redemption panel unintentionally. Now resets cleanly when the 3-second window expires.',
      'FIX /diff Copy-as-text — guard against copying "0 tweaks applied" snapshot when the audit returns an empty active set.',
    ],
  },
  {
    version: '0.1.52',
    date: '2026-05-09',
    highlights: [
      'NEW /diff page — every applied tweak in one consolidated audit table. Shows on-target / drift / partial / unknown verdict per row, expandable per-action detail, summary strip across the top, "copy as text" so users can DM their tune. Catches drift from Windows Update / other tuners / accidental BIOS resets.',
      'NEW third-party benchmark score logger on /benchmark — Cinebench R23 / 2024 multi+single, 3DMark Time Spy / Time Spy Extreme / Steel Nomad / Speed Way / Fire Strike, plus CS2-fps-bench and Fortnite-replay-fps. Per-benchmark history, latest delta vs previous, point/fps unit-aware. Persisted to localStorage.',
      'NEW CS2 competitive autoexec.cfg FileWrite — converged-pro baseline (raw input + 128-tick netcode + interp 0/ratio 1 + lag-comp + mat_queue_mode 2 + audio mix-ahead 25ms). Lives in cfg/autoexec.cfg, snapshot-backed revert.',
      'NEW Apex Legends competitive videoconfig.txt FileWrite — strips gibs / ragdoll collision / particles / film grain / dynamic super-sampling / cascade shadows. Read-only enforcement step required after apply (PowerShell `attrib +R` snippet documented in the tweak description) since Apex rewrites videoconfig at launch.',
      'Skipped Valorant FileWrite — Vanguard kernel AC fights config-dir modifications. Will ship a /guides article instead next batch.',
    ],
  },
  {
    version: '0.1.51',
    date: '2026-05-09',
    highlights: [
      'CI fix: Tauri 2 needs `createUpdaterArtifacts: true` in bundle config to actually emit latest.json. v0.1.50 shipped without it (silent no-op). v0.1.51 emits the signed manifest. v0.1.49+ installs in the wild now get the in-app update banner pointing at this build.',
    ],
  },
  {
    version: '0.1.50',
    date: '2026-05-09',
    highlights: [
      'NEW RAM Tightening Advisor on /diagnostics — reads Win32_PhysicalMemory + identifies the IC die type from the part number (Samsung B-die / Hynix M-die / Hynix A-die / Hynix CJR/DJR / Micron Rev.E / Hynix DDR5 etc). Per-stick: vendor / part / capacity / speed / voltage + tuning character paragraph + links to Thaiphoon Burner / DRAM Calculator / TestMem5 / Buildzoid. Closest thing to a free 5-8% FPS — read-only, articleware. We never auto-flash BIOS.',
      'NEW /guides article: "The latency budget — every layer, cited" — full click-to-pixel breakdown (input + Windows/driver + game/render/queue + GPU + display + network), per-layer tunable vs hardware-fixed, with Battle(non)sense + NVIDIA Reflex whitepaper + Blur Busters citations. Net deltas table: 76 ms stock → 31.5 ms tuned on a comparable rig.',
      'NEW /guides article: "The grind layer — sleep, sessions, warmups, body" — Stanford sleep + athletic performance data (9% accuracy improvement from 7→10 hours), Aussie Antics personal-training-background take on body grind, 90/10 session cadence research from Anders Ericsson, fixed warmup routine framework, VOD review prompts, what to copy from each pro on /grind.',
      'FIRST signed release. CI now has TAURI_SIGNING_PRIVATE_KEY + TAURI_SIGNING_PRIVATE_KEY_PASSWORD secrets — release.yml emits a signed latest.json alongside the .exe. v0.1.49 installs in the wild get the in-app update banner the moment this release publishes. End-to-end auto-update pipeline closed.',
    ],
  },
  {
    version: '0.1.49',
    date: '2026-05-09',
    highlights: [
      'NEW per-tweak impact measurement — small "📏 measure" button on every Tweak row. Click it: runs Asta Bench (~30s) → applies the tweak → settles 4s → reruns Asta Bench. Persists the measured composite delta keyed by tweakId in localStorage. Catalog row shows "measured +0.8 score" inline once you have data — empirical, not vibes. Free-tier feature.',
      'NEW Pre-Tournament Audit on /asta — one button below Activate, ~40s, six checks: Latency Health Score ≥ 75, ping p50 < 30 ms / jitter < 8 ms, DPC < 2%, Game DVR off, no recording/overlay apps running (OBS / Streamlabs / GeForce Experience / ShadowPlay), Windows Update + Search Indexer services stopped. Pass / warn / fail per row + an overall verdict ribbon.',
      'NEW Asta Bench HUD on Dashboard — small glanceable card with your latest composite + 10-snapshot sparkline (rising = green, falling = red). Click → /benchmark.',
      'NEW auto-update via Tauri updater plugin — every launch checks https://github.com/MaxxTopia/optimizationmaxxing/releases/latest/download/latest.json. New version available? Banner appears at top of app — one click downloads + verifies signature against bundled minisign public key + relaunches into the new build. v0.1.49 ships the plumbing; v0.1.50+ users get the prompt.',
      'CI release.yml wired with TAURI_SIGNING_PRIVATE_KEY + TAURI_SIGNING_PRIVATE_KEY_PASSWORD env vars + updaterJsonPreferNsis=true so future tag pushes auto-emit a signed latest.json.',
      'Pipeline ops fix — patched the 6 sibling sync-*-release.yml workflows (aimmaxxer / clipmaxxer / discordmaxxer / dropmaxxer / editmaxxing / viewmaxxing) with the same actions:write + gh workflow run deploy.yml step we shipped on the optimizationmaxxing sync. Future product releases auto-cascade through the deploy chain too.',
      'Refactor: Asta Bench logic moved to src/lib/astaBench.ts so /benchmark page + per-tweak measure flow share the same scoring + runner. No double-implementations.',
      'New Tauri command: audit_state() — sysinfo process scan + winreg Game DVR probe + service-state queries.',
    ],
  },
  {
    version: '0.1.48',
    date: '2026-05-09',
    highlights: [
      'NEW Asta Mode — VIP-only ceiling preset bundling every aggressive lever this app reaches. Black Clover anti-magic visual treatment: void background, white SVG hairline cracks with flicker, crimson border pulse on hover, 5-leaf grimoire glyph, Pirata One serif, rotating manifesto quote band. Dashboard card + dedicated /asta page.',
      'NEW Fortnite competitive Engine.ini FileWrite tweak — writes the Bugha/Mongraal/Clix-converged baseline (PostProcess/Shadow/ViewDistance/Effects/Foliage all to 0, motion blur off, anti-aliasing off, mesh LOD bias maxed, logs muted) to %LOCALAPPDATA%\\FortniteGame\\Saved\\Config\\WindowsClient\\Engine.ini. Snapshot-backed revert.',
      'NEW Asta Bench at /benchmark — 4-metric Latency Health Score 0-100. CPU sha256 single-thread (game-thread tail proxy), DPC % over 5s, ping jitter 30 samples to 1.1.1.1, frame-pacing stddev via 10s rAF (same DWM compositor Fortnite renders through). Persists snapshots to localStorage; before/after diff card auto-pairs the latest "before" + "after" snapshots and shows green/red deltas.',
      'NEW /grind page — curated knowledge channel with cited insights from Peterbot (THE GOAT), Veno, Aussie Antics, Mongraal, Clix, Reet, Bugha. Per-creator: credential + voice + rig snapshot + 3-6 insights with sources (ProSettings, Esports.gg, Liquipedia, Dignitas). Built to grow — adding a new pro is one entry append in src/lib/grind.ts.',
      'Asta Mode preset references ~30 existing aggressive tweaks + the new Engine.ini FileWrite. Apply via /asta page Activate button, one UAC prompt, snapshot-backed revert via Settings → Restore Point.',
      'Topnav order: Dashboard · Tweaks · Presets · Guides · Grind · Asta · Toolkit · Diagnostics · Session · Profile · Pricing · Settings · Changelog',
      'Backend: 2 new Tauri commands (bench_cpu, bench_ping). Cargo deps unchanged (sha2 already in tree from VIP module).',
    ],
  },
  {
    version: '0.1.47',
    date: '2026-05-08',
    highlights: [
      'NEW Cloudflare Worker first-claim ledger — drop a code in DM, friend pastes, code locks to their rig on first activation. No back-and-forth needed.',
      'Worker code at vip-worker/ with 5-step deploy in vip-worker/README.md. Free tier (100k req/day, 100k KV reads/day, 1k KV writes/day) — never going to hit it.',
      'New mint script: scripts/mint-unbound-codes.py — generates fresh random Crockford-base32 codes (16 chars = 80 bits, unguessable) ready to paste in DMs. Run with N to mint a batch: `python scripts/mint-unbound-codes.py 10`.',
      'VipRedemptionPanel now tries online claim first (the new flow), falls back to local HWID-bound HMAC verify if the worker is unreachable — so the older offline scripts/mint-vip-code.py <hwid> path still works as a fallback for high-trust gifts.',
      'New "already claimed by another rig" amber message replaces the generic fail when the worker returns 409 — tells the friend the code is dead and to ask for a fresh one.',
      'Worker URL configurable via OPTMAXXING_VIP_WORKER_URL env var at build time; default points at the workers.dev subdomain shape.',
    ],
  },
  {
    version: '0.1.46',
    date: '2026-05-08',
    highlights: [
      'NEW HWID-bound VIP redemption codes — no backend, no Stripe, no recurring billing. Friend installs the app, copies their HWID fingerprint from a hidden panel, DMs it to me, I run scripts/mint-vip-code.py <hwid> + DM the code back. Friend pastes + activates. Code only works on that exact rig.',
      'Easter-egg trigger: tap the VIP "$8" price on the Pricing page 5 times within 3 seconds → reveals the HWID display + redemption input. Apple-developer-mode pattern; nothing in the UI hints the price is interactive.',
      'Hypixel gold redemption panel — confetti burst on success, shake animation on miss, copyable fingerprint, MAXX-XXXX-XXXX-XXXX-XXXX paste-friendly format with whitespace + lowercase tolerated.',
      'Crockford-style base32 (no I/L/O/U) so codes survive being typed by hand from a phone.',
      'Rust + Python parity-locked: both implementations share the VIP_SECRET constant + algorithm, with a Rust unit test asserting the canonical "32 zeros" HWID produces the exact code Python emits. Drift between the two now fails CI.',
      'useVipStore extended with applyRedemption(code, hwid) — persists code + bound HWID alongside tier. Survives reboots; doesn\'t survive moving to a new rig (HWID changes).',
      '+8 cargo tests for vip module (mint determinism, per-HWID divergence, verify accept/reject, prefix/whitespace tolerance, alphabet sanity, Python parity vector). 32/32 unit tests pass.',
    ],
  },
  {
    version: '0.1.45',
    date: '2026-05-08',
    highlights: [
      'LHM dependency set complete — 27 DLLs bundled (LibreHardwareMonitorLib + HidSharp + RAMSPDToolkit-NDD + DiskInfoToolkit + 23 .NET runtime support libs). Validated end-to-end on a Ryzen 7 2700 + RTX 2070 + WD_BLACK SN770 + Corsair DDR4-3600 + ASRock X570 Steel Legend.',
      'Bundle config switched to glob (resources/lhm/*.dll) so future LHM upgrades do not require itemizing each transitive dep.',
      'Probe-validated sensor coverage: AMD Tctl/Tdie + per-core clocks + per-core load + per-core VID, NVIDIA GPU core temp + hot spot + fan + power + memory clock, NVMe SMART, motherboard zones via Nuvoton SuperIO.',
    ],
  },
  {
    version: '0.1.44',
    date: '2026-05-08',
    highlights: [
      'NEW LibreHardwareMonitor-backed Live Thermals. Real CPU package + per-core temps, GPU core/memory clocks + power + fan, NVMe SMART, motherboard zones, fan RPMs, voltage rails. v0.9.6 LHM bundled (~1.5 MB).',
      'Two-tier probe: unelevated user-mode probe runs every 2.5 s automatically (gets ACPI + GPU + SMART). "Enable full sensor access (UAC)" button fires the elevated probe — loads WinRing0 kernel driver, unlocks CPU package + voltage rails. Persists preference for next launch.',
      'Throttle banner fires automatically when any CPU sensor ≥ 95 °C, package ≥ 90 °C, or any GPU temp ≥ 88 °C.',
      'Fallback path: if LHM bundle fails (AV blocking the driver), card auto-falls-back to the v0.1.43 WMI + nvidia-smi probe so users still get something useful.',
      'NEW troubleshooting guide: "AV blocking WinRing0 / LHM" with Add-MpPreference snippet for Defender + notes for Bitdefender/Kaspersky/ESET/CrowdStrike. Linked from the Live Thermals error fallback.',
      'Per-component tile layout — CPU tile leads with package KPI + load + power + per-core breakdown details; each GPU gets its own tile with core+mem clocks; storage tile shows SMART temp + wear; motherboard sensors top-8.',
    ],
  },
  {
    version: '0.1.43',
    date: '2026-05-08',
    highlights: [
      'NEW Live Thermals + Throttle Watch on /toolkit — refreshes every 2 s. ACPI motherboard zones, NVIDIA GPU temp / clock / power / fan / utilization (via nvidia-smi), CPU live MHz vs base ratio. Banners red when thermal throttle is suspected.',
      'CPU throttle detection: surfaces "% of max frequency" from Win32_PerfFormattedData_Counters_ProcessorInformation; flags red if any thermal zone ≥ 80 °C while CPU runs < 90% of max.',
      'GPU throttle reasons decoded: nvidia-smi clocks_throttle_reasons.active hex bitmask → human-readable labels (sw power cap, hw thermal slowdown, hw power brake, etc.).',
      'NEW 8311 X-ONU-SFPP stick monitor on /toolkit — fetches the 8311 community firmware metrics endpoint (default https://192.168.11.1/cgi-bin/luci/8311/metrics), shows live temperature / TX/RX optical power / voltage / bias / PON state. Amber pill at 55 °C, red at 60 °C (pon.wiki recommends active cooling above 60 °C).',
      'Self-signed TLS tolerated for the LuCI cert. Auto-refresh toggle. Persists URL to localStorage. Raw JSON viewable for firmware-version debugging.',
      'Old "Live thermal probes" 28 °C ACPI-only card replaced. Disk Cleanup card unwrapped from the broken 2-column grid that left an empty right pane after extraction.',
      '+4 cargo tests for the 8311 metrics parser (typical shape, nested fields, string-with-units, parse-error fallback). 24/24 unit tests pass.',
    ],
  },
  {
    version: '0.1.42',
    date: '2026-05-08',
    highlights: [
      'NEW Dashboard Quick Start — first-run 3-card walkthrough (pick your game / apply preset / tune later) with deep-link to /tweaks?game=<id>. Dismissible; reappears on major upgrades.',
      'NEW /guides page — curated articles moved out of /toolkit footer into a dedicated route with per-game chip filter, search, and an "include advanced (SCEWIN / overclocks)" toggle. Old Toolkit section now redirects.',
      'Per-game callouts on every guide — pick Fortnite + see "For Fortnite:" line at the top of every relevant article. Article cards expose all callouts inline when expanded.',
      'NEW guide: lightweight Windows distros — Atlas / X-Lite / Tiny11 / Ghost Spectre / ReviOS compared side-by-side. Anticheat compat, update story, idle RAM, recommended-for. Includes our verdict on whether to build a maxxer-OS (not yet).',
      'NEW guide: BIOS + tweaks vs tournament rules — Fortnite (FNCS/EAC), Valorant (Vanguard/VCT), CS2 (VAC), Warzone (Ricochet+BattlEye). Maps every catalog tweak to per-anticheat verdicts.',
      'NEW guide: SCEWIN advanced track — read-only BIOS export workflow for diagnostics + before-you-flash backup. Article-only; we never auto-edit BIOS at runtime.',
      'gaming-mice guide rewritten with current ProSettings.net data (650+ Valorant pros, 328 Fortnite pros, May 2026): the "every pro uses 1600 DPI" myth is out — 800 is dominant in Val + Fortnite, 400 in CS2. Cited per-genre.',
      'Latency probe heads-up — first-run banner explains the brief flash so it doesn\'t feel broken. Persists optmaxxing-latency-probe-seen.',
      'Motion tokens (--motion-snap / --motion-arc / --motion-glow) — applied uniformly across all 5 themes. Per-theme tone via glow speed: Sonic kinetic, BO3 Zombies + DMC heavy, Val + Akatsuki neutral.',
      'surface-card hover-lift (1 px) for TikTok-pace responsiveness. Reduced-motion preference respected.',
    ],
  },
  {
    version: '0.1.41',
    date: '2026-05-08',
    highlights: [
      'NEW Akatsuki theme — cloud-red on void with Sharingan-gold accents and Cinzel display serifs. Brings the theme count to 5 (val · sonic · dmc · bo3 · akatsuki).',
      'BO3 theme reworked into BO3 Zombies — Pack-a-Punch gold + blood maroon + Origins-crypt black + parchment text + Pirata One serif headings + faint blood-drip text-shadow. The orange/olive corporate read is gone.',
      'Val theme polished — desaturated red, deeper base, sharper borders, tactical heading weight. No more candy-red plastic.',
      'NEW maxxer suite sidebar — ported wholesale from maxxtopia.com so the desktop app reads as the same product family. Indigo "fidget orb" close button with breathing pulse + smoke trail, click-zap electricity ripple in each product\'s accent, "Banish/Unleash the Menu" DMC tooltip, Sharingan-gold M brand mark.',
      '7 maxxer products in the rail (optimizationmaxxing, discordmaxxer, clipmaxxer, dropmaxxer, aimmaxxer, viewmaxxing, editmaxxing) with per-product accents + lock overlays for "coming soon".',
      'Heading fonts now load Pirata One + Cinzel + Cormorant Garamond + Metal Mania from Google Fonts on first launch (graceful fallback to system serifs offline).',
    ],
  },
  {
    version: '0.1.40',
    date: '2026-05-08',
    highlights: [
      'NEW per-game tweak filter — Tweaks page gains a Game chip row (Fortnite / Valorant / CS2 / Apex / Warzone / osu / OW2). Universal tweaks always show; tagged ones show only when their game is picked.',
      'NEW Tournament-eligibility flagging — high-risk tweaks (HVCI off, Hyper-V off, Spectre mitigations off) carry a per-game ⚠ pill and a "hide tournament-breaking" filter when a game is selected.',
      'NEW Risk legend — click the ? next to the Risk filter to see what 1/2/3/4 actually mean (Safe / Standard / Expert / Extreme). Hover any chip for the same.',
      'VIP badges restyled with a Hypixel-gold gradient + crown so locked tweaks read as locked at a glance instead of as another accent chip.',
      'NEW in-app Bufferbloat probe — runs a 30 MB Cloudflare /__down stream while pinging 1.1.1.1, scores idle vs loaded p50 with an A–F grade. External Waveform / DSLReports / fast.com / Ookla links demoted to a "deeper test" footer.',
      'No more flashing cmd windows — every PowerShell / ping / bcdedit probe now runs with CREATE_NO_WINDOW. Latency Probe + Bufferbloat + PCIe link + DPC + Session suspend are all silent.',
      'Centralized Game registry at src/lib/games.ts — single source of truth for tweak filtering, Session profiles, and (Phase 4) per-guide callouts.',
    ],
  },
  {
    version: '0.1.39',
    date: '2026-05-08',
    highlights: [
      'NEW Game Session mode — pick the game you\'re playing today (Fortnite / Valorant / CS2 / osu / Custom), see every competing launcher / voice / music / overlay running, hit Start to suspend them all',
      'Suspend-Process freezes them in RAM — no CPU, no IO, instant resume on End Session',
      'Per-game keep-list: Epic stays alive when you pick Fortnite, Vanguard + Riot stack stay alive for Valorant, Steam stays alive for CS2',
      'Force-resume-by-name recovery for stuck-suspended processes after a crash',
    ],
  },
  {
    version: '0.1.38',
    date: '2026-05-08',
    highlights: [
      '3 new fiber-aware NIC offload tweaks: net.nic.rsc.disable, net.nic.checksum-offload.disable, net.nic.lso.disable — let the CPU handle packet work for tighter frametimes',
      'Renamed Ultimate Performance plan → "DT Tournament" with explicit thermal-limits-still-active note',
      'New Recommended Gear research article — mouse / keyboard / pad / monitor / network framework, no affiliate links',
    ],
  },
  {
    version: '0.1.37',
    date: '2026-05-07',
    highlights: [
      'Launch splash screen — transparent 360×360 squircle with the lightning bolt + neon-blue ripple sweeping vertically through the bolt path',
      'Closes when the React app finishes mounting (1.2s minimum so the animation gets one full sweep) — 5s self-close fallback if the main window never wakes',
      'Tauri 2 splash via separate window definition; main window starts hidden, Rust close_splashscreen command swaps them',
    ],
  },
  {
    version: '0.1.36',
    date: '2026-05-07',
    highlights: [
      'New brand mark — pink-magenta squircle with white lightning bolt (the lightning-bolt-in-square design from discordmaxxer\'s earlier era)',
      'Replaced ICO + 3 PNG sizes (32×32, 128×128, 256×256) + SVG, fixed broken /vite.svg favicon reference in index.html',
    ],
  },
  {
    version: '0.1.35',
    date: '2026-05-07',
    highlights: [
      'Research-driven mega-batch — 4 parallel research agents, every claim cited, then ship',
      'NEW Diagnostics cards: Intel 13/14gen Microcode (Vmin Shift Instability detector vs 0x12B floor) + VBS Status (BCD + HVCI + Win32_DeviceGuard tri-probe)',
      'Live DPC sparkline with 1-Hz toggle — 60s rolling window with 5% threshold reference line',
      'Catalog 68 → 87: HID priority (mouse + keyboard ThreadPriority=31 + queue size 20), VBS HVCI registry disable, IFEO CpuPriorityClass=High for Fortnite/Valorant/CS2, 9 service kills (WerSvc, MapsBroker, RetailDemo, Fax, WMP-Net, Geolocation, Smart Card x3, Biometric, TabletInput), 13 scheduled-task batch disable (Compat Appraiser, CEIP, Maps, Feedback, WER), MSI mode PS enumeration on Display+Net+AudioEndpoint with hard exclude of storage/xHCI',
      'NEW Clean State Gaming community preset (🛡) bundling 19 of the above',
      'Honest non-shippers: IFEO Affinity is folklore (does not work). Realtime priority causes input starvation. CRU is too risky for one-click. NVPI/DDU need Phase 4d-v2 ExternalToolInvoke.',
    ],
  },
  {
    version: '0.1.34',
    date: '2026-05-07',
    highlights: [
      'New Latency Probe on Toolkit — 6 curated gaming-relevant ping targets (Cloudflare, Google, Epic, Riot NA/EUW/KR) + custom-host slot for game-server IP from netstat',
      'New PCIe Link card on Diagnostics — flags GPU running below max width (x8 instead of x16) or below max gen, with ASPM caveat copy',
      'New AMD UCLK warning on Diagnostics — heuristic flag if Ryzen 7000 RAM > 6400 MT/s likely fell into 1:2 mode (or Ryzen 5000 > 3800 MT/s lost FCLK 1:1)',
      'New Discord low-FPS research article — 4 manual toggles + why we can\'t automate it (Discord uses binary leveldb prefs)',
    ],
  },
  {
    version: '0.1.33',
    date: '2026-05-07',
    highlights: [
      'Audit-deferral correctness pass — every UX/edge-case flag from the 3-agent audit shipped',
      'DPC measurement: migrated to ProcessorInformation class (per-NUMA / per-CCD breakdown on hybrid Intel + dual-CCD Ryzen)',
      'DPC card: warming-up badge for first read; auto-retry after 1.5s if all-zero',
      'NIC tweaks: replaced -ErrorAction SilentlyContinue with probe-and-log to %LOCALAPPDATA%\\optmaxxing\\nic-tweak.log so users can verify which adapters actually accepted each property',
      'New formFactor target: laptop-hostile tweaks (core-parking, PCIe ASPM, USB-3 link-power, dynamic-tick, power-throttling) now gated to desktop only',
      'FileWrite revert: pins apply-time resolved path in pre-state so env-var changes between apply/revert can\'t restore to the wrong file',
      'registry::delete_value now propagates permission errors instead of swallowing all',
      'is_user_profile_path no longer trusts %TEMP%/%TMP% (could redirect outside profile)',
      'Preview drawer: surfaces "one-way" actions (subkey-delete + PowershellScript with revert: null) prominently before apply',
    ],
  },
  {
    version: '0.1.32',
    date: '2026-05-07',
    highlights: [
      'AUDIT-DRIVEN CORRECTNESS PASS — 3 research agents validated every tweak against Microsoft Learn + community sources',
      'Removed 10 placebos / folklore entries (catalog 78 → 68 honest tweaks): bcd.useplatformtick, bcd.clockres.0.5ms, MaxFreeTcbs, GlobalMaxTcpWindowSize, Tcp1323Opts, DefaultTTL, MaxUserPort, TcpTimedWaitDelay, IRPStackSize, bcd.hpet-device duplicate',
      'Fixed 2 actively wrong tweaks: ui.zone-warning.disable (value 1 → 2 to actually strip MOTW), ui.mouse.disable-shadow (now writes Desktop\\MouseShadow not Cursors\\Scheme Source)',
      'Fixed 2 revert bugs: power.pcie.link-state.off restores AC=1 (was 2), net.nic.flow-control falls back through 4 vendor-spelled values',
      'Rebuilt Network Low-Latency preset around tweaks that actually move the needle on Win10/11 (NIC interrupt mod, RSS, hosts blocks)',
      'Trimmed Frame Pacing to 6 verified-real BCD tweaks; Tournament FPS to 6 entries (dropped placebo + duplicate)',
      'Updated rationales for priority-separation, cpu-mitigations (only Spectre v2 + Meltdown not MDS), windows-spotlight (CloudContent not lock-screen), telemetry (Enterprise-only caveat)',
    ],
  },
  {
    version: '0.1.31',
    date: '2026-05-07',
    highlights: [
      'New FileWrite engine action variant — catalog can now ship file-level tweaks (Engine.ini, GameUserSettings.ini, .nip profiles, .cfg overrides)',
      'Snapshot-backed revert: prior file bytes captured base64 (≤1 MB), restored byte-perfectly',
      'Path env-var expansion: %USERPROFILE% / %APPDATA% / %WINDIR% / etc.',
      'User-profile paths apply unelevated; system paths route through the existing one-UAC batch',
      'Phase 4d-v2 milestone — ExternalToolInvoke (NVIDIA Profile Inspector + ParkControl + msi-util) deferred until we have signed bundled binaries',
    ],
  },
  {
    version: '0.1.30',
    date: '2026-05-07',
    highlights: [
      'New DPC + Interrupt Time card on Diagnostics — measurable before/after for every preset',
      'Save baseline → apply preset → Refresh → see exactly which way the needle moved',
      'Healthy-rig threshold lines (green ≤2% · neutral 2-5% · red >5%) so you can tell at a glance whether a driver is misbehaving',
      'This is the differentiator: every other tweak utility applies and asks you to trust them. We measure.',
    ],
  },
  {
    version: '0.1.29',
    date: '2026-05-07',
    highlights: [
      'Catalog 70 → 78: 8 deepest-impact latency tweaks pros run that no other tuner ships',
      'NIC: Interrupt Moderation off · Flow Control off · RSS forced on (PowerShell, all up-physical adapters)',
      'CPU: Core Parking disabled (powercfg, no third-party tool) · TCP window cap',
      'Power: PCIe ASPM off · USB-3 Link Power Mgmt off (reveal + disable in one)',
      'Timer: device-side HPET disable (Service Start=4) — pairs with bcd.useplatformclock',
      'New "Tournament FPS" community preset bundles all 8 — one UAC, fully reversible',
    ],
  },
  {
    version: '0.1.28',
    date: '2026-05-07',
    highlights: [
      'New "Scan rig state" on Tweaks page — compares every tweak\'s current registry/BCD value against its target so you can see which are already set vs which would change',
      'Per-row state badge: ✓ already set · ◐ partial match · ✗ would change · ? unknown (PowerShell)',
      'Expanded TweakRow now shows a per-action breakdown: "Currently 1, target 0", etc.',
      'New "On-rig" filter — show only tweaks that already match, would change, or are partial',
    ],
  },
  {
    version: '0.1.27',
    date: '2026-05-07',
    highlights: [
      'New Diagnostics page — one-shot rollup of rig + live CPU/RAM + temps + disk-free with Copy-snapshot for Discord support posts',
      'Landing site refreshed to v0.1.27 stats (70 tweaks, 10 presets)',
    ],
  },
  {
    version: '0.1.26',
    date: '2026-05-07',
    highlights: [
      'Changelog page now reachable from the in-app nav (was direct-URL-only)',
      'Rig targeting expanded to 26/70 tweaks — OS-build floors on FSE, Power Throttling, Ultimate Performance, Bing-in-Start, Modern Standby, Storage Sense, Cloud Clipboard',
    ],
  },
  {
    version: '0.1.25',
    date: '2026-05-07',
    highlights: [
      'Catalog now 70 tweaks: + Wake Timers, News-and-Interests, Storage Sense, Snap Layouts hover, Cloud Clipboard',
      '/changelog page route — full version history',
      'Dashboard score-blocker hint: "Lift the score: try <preset>"',
      'Compare matrix gains free-text search; Preview KindChip glyphs (🔑 🗝 ⚙ ⌨); Community preset glyphs (🔋 🎨 🎥 🏆 🌙)',
      'web-landing/ sitemap.xml + robots.txt for indexability',
    ],
  },
  {
    version: '0.1.23',
    date: '2026-05-07',
    highlights: [
      'New Calm Mode community preset — bundles every Win10/11 annoyance kill (Recall, Spotlight, Sticky Keys, transparency, autostart pile-up)',
      'OG image scaffolding (web-landing/og.html → og.png) for social sharing',
    ],
  },
  {
    version: '0.1.21',
    date: '2026-05-07',
    highlights: [
      'Expandable TweakRow — click to see Rationale / Risk explanation / Source',
      'Recently Applied card on Dashboard',
      'Compare Presets matrix modal',
      'Preset glyphs across the UI (⚡ 🎯 🎬 ⏱ 🌐)',
    ],
  },
  {
    version: '0.1.20',
    date: '2026-05-07',
    highlights: [
      'Suggest a Tweak modal on Tweaks page — copy-as-message, email, Discord (when wired)',
      'Tweaks Preview drawer redesign — per-action cards with Before → After value boxes (replaces raw JSON)',
    ],
  },
  {
    version: '0.1.19',
    date: '2026-05-07',
    highlights: [
      'What\'s-New modal on first launch after upgrade — shows new entries since you last opened the app',
    ],
  },
  {
    version: '0.1.18',
    date: '2026-05-07',
    highlights: [
      'New Tune Score on Dashboard — 0-100 health grade with Stock / Lukewarm / Tuned / Tournament tiers',
      'Apply All Recommended button — batches every visible recommendation into one UAC',
    ],
  },
  {
    version: '0.1.17',
    date: '2026-05-07',
    highlights: [
      '4 bundled community presets — Laptop Tuning, iGPU Rig, Streamer Plus, Competitive FPS Pure',
      'Browse community button on Presets page — one-click import per preset',
    ],
  },
  {
    version: '0.1.16',
    date: '2026-05-07',
    highlights: [
      'Custom Preset Builder — pick any tweaks from the catalog, name + describe, save locally',
      'Export / Import as JSON for sharing presets with friends',
      'Landing site refreshed to v0.1.16 stats',
    ],
  },
  {
    version: '0.1.15',
    date: '2026-05-07',
    highlights: [
      'Catalog 60 tweaks: + Discord/Steam autostart-kill, + Bing-in-Start disable',
      'Per-tweak rig targeting (15 entries tagged) — recommendations sharpen per CPU/RAM/OS-build',
    ],
  },
  {
    version: '0.1.13',
    date: '2026-05-07',
    highlights: [
      '+5 tweaks from LLM extraction pass-3 — Driver Auto-Updates, SmartScreen, Zone Warning, MPO, Win11 Windowed-Game-Opt',
      'New Recommended Tweaks card on Dashboard — top 6 unapplied that match your rig',
    ],
  },
  {
    version: '0.1.11',
    date: '2026-05-06',
    highlights: [
      'Restore Point on Settings — one-click bulk revert under a single UAC',
      'Tweaks page gains free-text search + risk / admin / state filters',
    ],
  },
  {
    version: '0.1.9',
    date: '2026-05-06',
    highlights: [
      'PowerShell action engine — vetted scripts via base64-utf16-le encoding for cmd.exe safety',
      '+3 PowerShell tweaks: MMAgent compression off, Ultimate Performance scheme, Hibernation off',
    ],
  },
  {
    version: '0.1.6',
    date: '2026-05-06',
    highlights: [
      'BcdeditSet engine + 5 boot-store tweaks (TSC sync, hypervisor off, useplatformclock, etc)',
      'New Frame Pacing preset bundling boot-time timer overhauls',
    ],
  },
]
