import { Link } from 'react-router-dom'

/** The single raw-performance path for dedicated competitive Fortnite rigs. */
export function FortniteLatencyPlan() {
  return (
    <section className="surface-card p-5 space-y-4 border-sky-500/30">
      <div>
        <p className="text-xs uppercase tracking-widest text-sky-300/80">Fortnite raw performance</p>
        <h2 className="text-xl font-bold">One competitive path: maximum speed</h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-text-muted">
          OptimizationMaxxing is built for a dedicated gaming rig. The target is the shortest
          practical render and input path, not tear-free presentation. Asta applies the supported
          Windows settings; use the checklist below for the game and display controls it cannot
          safely own.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-md border border-border bg-bg-base/40 p-4 space-y-2">
          <p className="text-base font-semibold text-text">1. Display: remove the queue</p>
          <p className="text-sm leading-relaxed text-text-muted">
            Set the monitor to its highest refresh rate. Turn G-Sync/VRR off and keep V-Sync off
            in Fortnite and the NVIDIA profile. This path accepts tearing in exchange for the
            lowest practical queue latency. The Fortnite NVPI profile can request G-Sync off at
            the driver level, but the monitor's OSD or display-level authorization is separate,
            so verify that one display setting yourself.
          </p>
          <a href="https://www.nvidia.com/en-us/geforce/guides/system-latency-optimization-guide/" target="_blank" rel="noreferrer" className="inline-flex text-sm text-accent hover:underline">NVIDIA: system-latency guide ↗</a>
        </div>
        <div className="rounded-md border border-border bg-bg-base/40 p-4 space-y-2">
          <p className="text-base font-semibold text-text">2. Fortnite: keep the render path short</p>
          <p className="text-sm leading-relaxed text-text-muted">
            Use Performance Mode or the lowest-latency renderer that wins your measured 1% lows.
            On NVIDIA, use Reflex On + Boost and keep Fortnite's V-Sync off. Use one frame limiter
            only; uncapped is the raw baseline, while a fixed cap is useful when it produces
            steadier frame times on the specific rig.
          </p>
          <a href="https://store.epicgames.com/news/fortnite-on-pc-best-settings-for-competitive-play-in-2026" target="_blank" rel="noreferrer" className="inline-flex text-sm text-accent hover:underline">Epic: competitive PC settings ↗</a>
        </div>
        <div className="rounded-md border border-border bg-bg-base/40 p-4 space-y-2">
          <p className="text-base font-semibold text-text">3. Driver and Windows: performance bias</p>
          <p className="text-sm leading-relaxed text-text-muted">
            Apply Asta's supported, read-back-safe settings, then explicitly choose the Fortnite
            Extreme NVIDIA profile when NVIDIA is detected. Keep shader cache enabled. Do not
            stack driver Ultra Low Latency or CPL overrides on top of Reflex, force Threaded
            Optimization off, or disable protections just to make the preset look more extreme.
          </p>
          <a href="https://www.nvidia.com/content/Control-Panel-Help/vLatest/en-us/mergedProjects/nv3d/Manage_3D_Settings_%28reference%29.htm" target="_blank" rel="noreferrer" className="inline-flex text-sm text-accent hover:underline">NVIDIA: driver settings reference ↗</a>
        </div>
        <div className="rounded-md border border-border bg-bg-base/40 p-4 space-y-2">
          <p className="text-base font-semibold text-text">4. CPU, Ethernet, and thermals</p>
          <p className="text-sm leading-relaxed text-text-muted">
            Let Windows schedule Fortnite across the detected CPU sets first; the watcher is an
            optional measured experiment, not a blind core-number guess. Asta changes exposed NIC
            power and latency properties only when the driver provides read-back. Keep the game at
            high priority, never Realtime, and watch clocks, temperatures, DPC, and frame-time
            spikes so the race-car tune does not become thermal throttling.
          </p>
          <a href="https://learn.microsoft.com/en-us/windows/win32/procthread/cpu-sets" target="_blank" rel="noreferrer" className="inline-flex text-sm text-accent hover:underline">Microsoft: CPU Sets ↗</a>
        </div>
      </div>

      <div className="rounded-md border border-amber-500/30 bg-amber-500/5 p-4 space-y-1.5">
        <p className="text-base font-semibold text-text">Proof that the tune is helping</p>
        <p className="text-sm leading-relaxed text-text-muted">
          Use the same build, driver, Creative route, graphics, cap, display, and background apps.
          Capture at least three runs in Match Scan before and after; keep the tune only when
          average FPS, 1%/0.1% lows, worst frametime, and control feel hold up. A successful
          command, synthetic ping, or higher average FPS alone does not prove lower input latency.
          Repeat after reboot to verify persistence.
        </p>
      </div>

      <Link to="/match-scan" className="inline-flex text-sm font-semibold text-accent hover:underline">
        Open Match Scan for a real-game comparison →
      </Link>
    </section>
  )
}
