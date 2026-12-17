import Link from 'next/link';
import Rate from '@/components/Rate';
import Breadcrumb from '@/components/Breadcrumb';
import Schema from '@/components/Schema';
import { graph, breadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: 'Our Fleet | Sedans, SUVs and Mercedes Sprinter Vans',
  description: 'Vehicle classes, how many passengers each seats and how much luggage actually fits. Choose by group size and checked bags, not by the badge on the bonnet.',
  alternates: { canonical: '/fleet' },
};

const trail = [
  { name: 'Home', href: '/' },
  { name: 'Fleet' },
];

export default function FleetPage() {
  return (
    <>
      <Schema data={graph(breadcrumbSchema(trail))} />
<Breadcrumb trail={trail} />

      {/* Section 1: Interactive 3D Vehicle & Cabin Studio */}
      <section id="stage-3d" className="bg-obsidian py-12 lg:py-16 border-b border-obsidian-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          {/* Header Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-card border border-obsidian-border mb-3">
                <span className="material-symbols-outlined text-sm text-champagne" aria-hidden="true">3d_rotation</span>
                <span className="text-xs font-semibold uppercase tracking-wider text-champagne">Interactive 360° Studio</span>
              </div>
              <h1 className="font-display text-3xl lg:text-5xl font-semibold text-ivory">
                3D Fleet &amp; Executive Cabin Explorer
              </h1>
            </div>

            {/* Exterior / Interior Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-obsidian-elevated border border-obsidian-border self-start md:self-auto">
              <button type="button" id="view-ext-btn" className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-champagne text-obsidian transition-colors">
                Exterior 3D
              </button>
              <button type="button" id="view-int-btn" className="px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-ivory-muted hover:text-ivory transition-colors">
                Cabin Interior
              </button>
            </div>
          </div>

          {/* 4:8 Split: Fleet Class Selector / Interactive 3D Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left 4 Columns: Vehicle Class Switcher & Specs */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <button type="button" data-vkey="sedan" className="v3d-btn text-left p-4 rounded-xl border border-champagne bg-obsidian-elevated transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-ivory">First Class Sedan</span>
                  <span className="text-xs font-bold text-champagne tabular-nums"><Rate vehicle="sedan" field="perHour" /> / HR</span>
                </div>
                <p className="text-xs text-ivory-muted mt-1">Mercedes-Benz S580 Maybach · 3 PAX</p>
              </button>

              <button type="button" data-vkey="suv" className="v3d-btn text-left p-4 rounded-xl border border-obsidian-border bg-obsidian-card hover:border-champagne/60 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-ivory">Luxury SUV</span>
                  <span className="text-xs font-bold text-ivory-muted tabular-nums"><Rate vehicle="suv" field="perHour" /> / HR</span>
                </div>
                <p className="text-xs text-ivory-muted mt-1">Cadillac Escalade ESV · 6 PAX</p>
              </button>

              <button type="button" data-vkey="sprinter" className="v3d-btn text-left p-4 rounded-xl border border-obsidian-border bg-obsidian-card hover:border-champagne/60 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-ivory">Executive Sprinter</span>
                  <span className="text-xs font-bold text-ivory-muted tabular-nums"><Rate vehicle="sprinter" field="perHour" /> / HR</span>
                </div>
                <p className="text-xs text-ivory-muted mt-1">Mercedes Sprinter Jet Class · 14 PAX</p>
              </button>

              <button type="button" data-vkey="limo" className="v3d-btn text-left p-4 rounded-xl border border-obsidian-border bg-obsidian-card hover:border-champagne/60 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-ivory">Stretch Limousine</span>
                  <span className="text-xs font-bold text-ivory-muted tabular-nums"><Rate vehicle="limo" field="perHour" /> / HR</span>
                </div>
                <p className="text-xs text-ivory-muted mt-1">Formal Stretch Coach · 9–16 PAX</p>
              </button>

              {/* Selected Vehicle Quick Summary */}
              <div className="bg-obsidian-elevated border border-obsidian-border rounded-2xl p-5 flex flex-col gap-4 mt-2">
                <div>
                  <span id="v3d-model" className="text-xs font-bold uppercase tracking-wider text-champagne">Mercedes-Benz S580</span>
                  <h2 id="v3d-title" className="font-display text-2xl font-semibold text-ivory mt-0.5">First Class Sedan</h2>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center border-t border-b border-obsidian-border py-3">
                  <div>
                    <span className="text-xs text-ivory-muted">Guests</span>
                    <p id="v3d-pax" className="text-base font-bold tabular-nums text-ivory">3</p>
                  </div>
                  <div>
                    <span className="text-xs text-ivory-muted">Bags</span>
                    <p id="v3d-bags" className="text-base font-bold tabular-nums text-ivory">3</p>
                  </div>
                  <div>
                    <span className="text-xs text-ivory-muted">Length</span>
                    <p id="v3d-len" className="text-base font-bold tabular-nums text-ivory">~17 ft</p>
                  </div>
                </div>
                <Link href="/#rate-calculator" className="w-full bg-champagne hover:bg-champagne-hover text-obsidian font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl text-center transition-colors">
                  Calculate rate for this vehicle
                </Link>
              </div>
            </div>

            {/* Right 8 Columns: 3D Perspective Orbit Stage with Hotspots */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="stage-3d-wrap relative bg-obsidian-elevated border border-obsidian-border rounded-2xl p-5 overflow-hidden">
                {/* Top Telemetry Bar */}
                <div className="flex items-center justify-between text-xs text-ivory-muted mb-4">
                  <span className="inline-flex items-center gap-2 uppercase tracking-widest font-semibold text-champagne">
                    <span className="material-symbols-outlined text-base" aria-hidden="true">touch_app</span>
                    Drag or move cursor to orbit 3D stage
                  </span>
                  <span id="orbit-angle-readout" className="tabular-nums font-semibold text-ivory">YAW 0° · PITCH 0°</span>
                </div>

                {/* 3D Tiltable Stage */}
                <div id="stage-3d-card" className="stage-3d-card relative rounded-xl overflow-hidden border border-obsidian-border bg-obsidian cursor-grab active:cursor-grabbing">
                  <img id="v3d-img" src="https://lh3.googleusercontent.com/aida/ALJJyrB7HgXExIkg9mNFhn5mDRrOd_n4p232O5CH5U6_ge3Xb2D66JcuEfG80GiovwlPStAlzmJYxhq1IexDpw9aRTBxQREz4aFTaTbpHDuCVO9rDhpu96qygXZjfTN9wZT0PL2ZVgUN-y5OOymnvzRdRUw-tFnOWmhfwjDqtYqmhgMJQuVytCpDg14b0NgAiIMQL4-s-_F4rvfVReN0UXhVjonr7IXQtr-JFDJmeUKPnbysCV3kJ_IeOUPBLIhNxnYs8jA" alt="3D studio render of obsidian black Mercedes-Benz S-Class on circular turntable" className="w-full aspect-[16/9] object-cover select-none pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent pointer-events-none"></div>

                  {/* Interactive 3D Hotspot Pins */}
                  <button type="button" data-spot="glass" aria-label="Acoustic Glass" className="hotspot-pin absolute top-[34%] left-[44%] w-7 h-7 rounded-full bg-obsidian/90 border border-champagne text-champagne flex items-center justify-center text-xs font-bold">
                    <span className="absolute inset-0 rounded-full border border-champagne animate-hotspot"></span>
                    1
                  </button>

                  <button type="button" data-spot="lounge" aria-label="Executive Rear Lounge" className="hotspot-pin absolute top-[44%] left-[56%] w-7 h-7 rounded-full bg-obsidian/90 border border-champagne text-champagne flex items-center justify-center text-xs font-bold">
                    <span className="absolute inset-0 rounded-full border border-champagne animate-hotspot"></span>
                    2
                  </button>

                  <button type="button" data-spot="luggage" aria-label="Luggage Bay" className="hotspot-pin absolute top-[48%] left-[74%] w-7 h-7 rounded-full bg-obsidian/90 border border-champagne text-champagne flex items-center justify-center text-xs font-bold">
                    <span className="absolute inset-0 rounded-full border border-champagne animate-hotspot"></span>
                    3
                  </button>

                  {/* Floating Hotspot Inspector Callout */}
                  <div id="hotspot-callout" className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 bg-obsidian/95 border border-champagne rounded-xl p-4">
                    <span id="spot-tag" className="text-xs font-bold uppercase tracking-wider text-champagne">Hotspot 01 · Acoustic Engineering</span>
                    <h3 id="spot-title" className="text-base font-semibold text-ivory mt-0.5">Laminated Acoustic Glass</h3>
                    <p id="spot-desc" className="text-xs text-ivory-muted mt-1 leading-relaxed">
                      Dual-pane infrared-absorbing glass reduces cabin road noise to 42 dB for uninterrupted executive calls.
                    </p>
                  </div>
                </div>

                {/* 3D Camera Angle Presets + Turntable Ring */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 mt-4 border-t border-obsidian-border">
                  <div className="flex flex-wrap items-center gap-2">
                    <button type="button" data-yaw="0" data-pitch="0" className="angle-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-champagne text-obsidian transition-colors">Studio Center</button>
                    <button type="button" data-yaw="-10" data-pitch="4" className="angle-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-obsidian-card text-ivory-muted border border-obsidian-border hover:text-ivory transition-colors">Front 3/4</button>
                    <button type="button" data-yaw="10" data-pitch="3" className="angle-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-obsidian-card text-ivory-muted border border-obsidian-border hover:text-ivory transition-colors">Rear Lounge</button>
                    <button type="button" data-yaw="0" data-pitch="8" className="angle-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-obsidian-card text-ivory-muted border border-obsidian-border hover:text-ivory transition-colors">Elevated</button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-ivory-muted">
                    <svg className="w-5 h-5 text-champagne animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" strokeDasharray="4 3" />
                      <circle cx="12" cy="12" r="2" fill="currentColor" />
                    </svg>
                    <span className="tabular-nums">360° Turntable Active</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 2: Cabin Standards (Warm Pearl Section) */}
      <section className="bg-pearl text-charcoal py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
            <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">01 · Cabin Air</span>
            <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">HEPA &amp; Ionized Climate</h3>
            <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">Four-zone climate control pre-set to your preferred temperature 30 minutes prior to pickup.</p>
          </div>
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
            <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">02 · Connectivity</span>
            <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">Encrypted 5G &amp; USB-C</h3>
            <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">Dedicated high-speed cabin Wi-Fi and 100W laptop charging ports in every rear armrest.</p>
          </div>
          <div className="bg-pearl-card border border-pearl-border rounded-2xl p-6">
            <span className="text-xs font-bold uppercase tracking-widest text-charcoal-muted">03 · Hospitality</span>
            <h3 className="font-display text-2xl font-semibold text-charcoal mt-1">San Pellegrino &amp; Press</h3>
            <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">Chilled glass-bottled sparkling and still water, fresh mints, and daily financial press on request.</p>
          </div>
        </div>
      </section>
    </>
  );
}
