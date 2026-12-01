import { motion } from 'motion/react';
import { Sun, Activity, Flame, Cpu, Construction, Image as ImageIcon, ExternalLink } from 'lucide-react';

export default function OngoingResearch() {
  return (
    <section id="ongoing-research" className="py-24 bg-slate-900/40 border-y border-slate-800/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ongoing Research</h2>
          <div className="w-20 h-1 bg-amber-500 rounded-full mb-8"></div>
          <p className="text-lg text-slate-300 leading-relaxed">
            The projects I am working on now, with their current results and figures.
          </p>
        </motion.div>

        <div className="space-y-20">
          {/* Project 1: Modeling Solar Atmospheres */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-950/60 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                <Sun size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-50">Thermal Structure of Active Regions at 30 THz</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-10 mb-8">
              <div>
                <h4 className="text-xl font-semibold text-amber-400 mb-3">Mid-IR Diagnostics & Radiative Transfer</h4>
                <p className="text-slate-300 leading-relaxed text-sm mb-5">
                  Probing sunspot thermal stratification and Wilson depression by combining AR30T 10 μm (30 THz) observations, ALMA millimeter constraints, and 1D/3D non-LTE radiative transfer modeling (PAKAL 3D).
                </p>
                <h5 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-3">Key Results</h5>
                <ul className="space-y-3">
                  <li className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-amber-500 mt-1">✦</span>
                    <span><strong className="text-slate-100">3D Radiative Transfer &amp; Bandpass Validation:</strong> Computed 10 μm contribution functions and optical depths across semi-empirical models (quiet Sun, umbra, penumbra, and plage) over the AR30T bandpass. Extending 3D PAKAL with H⁻ stimulated emission and a sub-photospheric base boundary agrees with 1D C7 within &lt; 0.3%, ruling out 3D spherical geometry as the source of model discrepancies.</span>
                  </li>
                  <li className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-amber-500 mt-1">✦</span>
                    <span><strong className="text-slate-100">Quiet-Sun Offset:</strong> Both 1D models and 3D PAKAL overpredict the empirical quiet-Sun disk-center baseline (~5,200 K) by ~450 K, pointing to limitations in 1D static stratifications, non-LTE ionization, or convection.</span>
                  </li>
                  <li className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-amber-500 mt-1">✦</span>
                    <span><strong className="text-slate-100">Static Umbral Excess (AR 13777):</strong> Beam-smearing forward modeling leaves an irreducible umbral excess (+368 to +532 K) above the classical Maltby Model M floor, whereas the warmer Socas-Navarro umbral model agrees within 1.2%—revealing an opposite discrepancy between 10 μm (classical models too cold) and millimeter wavelengths (models too hot).</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-6">
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/sunspot-contours-overlay.png"
                    alt="AR30T 30 THz observation aligned with SDO/HMI continuum and umbral/penumbral contours"
                    className="w-full h-auto object-cover bg-white"
                  />
                  <div className="p-4 border-t border-slate-800">
                    <p className="text-xs text-slate-400 text-center">
                      AR30T 30 THz brightness temperature map co-aligned with SDO/HMI continuum and active-region feature contours.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/cf-tau-all-features.png"
                    alt="Normalised Contribution Functions and optical depths across semi-empirical solar models and corrected 3D PAKAL"
                    className="w-full h-auto object-cover bg-white"
                  />
                  <div className="p-4 border-t border-slate-800">
                    <p className="text-xs text-slate-400 text-center">
                      Normalised 10 μm Contribution Functions and optical depths across semi-empirical solar feature models and corrected 3D PAKAL.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-6 border-t border-slate-800/50">
              <span className="flex items-center gap-2 text-sm font-medium text-slate-400 bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800 cursor-not-allowed">
                <Construction size={16} className="text-amber-500" />
                <span>GitHub Repository: Under Construction</span>
              </span>
            </div>
          </motion.div>

          {/* Project 2: Solar Oscillation Studies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-950/60 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                <Activity size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-50">Post-Flare Umbral Oscillations</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-10 mb-8">
              <div>
                <h4 className="text-xl font-semibold text-amber-400 mb-3">Wave Dynamics at 10 μm (30 THz)</h4>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-medium text-amber-400">Submitted to ApJ</span>
                  <span className="px-3 py-1 bg-slate-900/80 border border-slate-700 rounded-full text-xs font-medium text-slate-300">Talk at the 57th SPD Meeting</span>
                </div>
                <p className="text-slate-300 leading-relaxed text-sm mb-5">
                  Multi-wavelength analysis of post-flare three-minute umbral oscillations in AR 13777 following an X1.3-class solar flare using AR30T 30 THz observations.
                </p>
                <h5 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-3">Key Results</h5>
                <ul className="space-y-3">
                  <li className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-amber-500 mt-1">✦</span>
                    <span>Detected statistically significant post-flare amplification of sub-cutoff (~3-minute) umbral oscillations after a delayed onset following the impulsive phase.</span>
                  </li>
                  <li className="text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-amber-500 mt-1">✦</span>
                    <span>Wavelet analysis reveals systematic frequency evolution across wave trains while brightness temperature remains stable, consistent with a flare-driven shift in the 10 μm formation height.</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-6">
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden shadow-lg">
                  <img
                    src="/images/pre-post-flare-wavelet-comparison.png"
                    alt="Pre-flare vs Post-flare Global Wavelet Power in the sunspot umbra"
                    className="w-full h-auto object-cover bg-white"
                  />
                  <div className="p-4 border-t border-slate-800">
                    <p className="text-xs text-slate-400 text-center">
                      Pre-flare vs. post-flare Global Wavelet Power showing significant ~3-minute oscillation enhancement after the flare.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-6 border-t border-slate-800/50">
              <span className="flex items-center gap-2 text-sm font-medium text-slate-400 bg-slate-900/50 px-4 py-2 rounded-lg border border-slate-800 cursor-not-allowed">
                <Construction size={16} className="text-amber-500" />
                <span>GitHub Repository: Under Construction</span>
              </span>
            </div>
          </motion.div>

          {/* Project 3: Preflare Brightening DEM Analysis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-950/60 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                <Flame size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-50">Pre-Flare Brightening DEM & Magnetic Analysis</h3>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-3xl mb-6">
              Collaborative study combining SDO/AIA Differential Emission Measure (DEM) inversions and SDO/HMI line-of-sight magnetograms to investigate pre-flare heating and magnetic field evolution along the polarity inversion line (PIL).
            </p>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              <h4 className="text-lg font-semibold text-amber-400 mb-3">Key Results</h4>
              <ul className="space-y-3">
                <li className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✦</span>
                  Identified pre-flare Emission Measure amplification at a nearly steady effective temperature prior to impulsive-phase CCD saturation, consistent with an expanding volume of heated plasma.
                </li>
                <li className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✦</span>
                  Observed concurrent magnetic flux cancellation along the PIL accompanying the early thermal onset.
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Project 4: ButterflAI 2.0 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-950/60 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                <Cpu size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-50">ButterflAI 2.0: Solar Dynamo Modeling</h3>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-3xl mb-6">
              Computational solar physics and statistical inference project modeling active region emergence across 12 solar cycles (1874–present) using a 2D non-homogeneous Poisson point process in PyTorch.
            </p>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
              <h4 className="text-lg font-semibold text-amber-400 mb-3">Key Results</h4>
              <ul className="space-y-3">
                <li className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✦</span>
                  Built a partially pooled hierarchical optimization framework validated with leave-one-cycle-out cross-validation and time-rescaling tests to infer latent subsurface toroidal magnetic field dynamics.
                </li>
                <li className="text-sm text-slate-300 flex items-start gap-2">
                  <span className="text-amber-500 mt-1">✦</span>
                  Generated synthetic butterfly diagrams via 2D thinning algorithms to evaluate empirical equatorward drift and latitudinal width scaling.
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Project 5: OpenMonitor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-950/60 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                <ImageIcon size={28} />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-50">Solar OpenMonitor</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-xs font-medium text-amber-400">Co-Founder</span>
                  <span className="px-3 py-1 bg-slate-900/80 border border-slate-700 rounded-full text-xs font-medium text-slate-300">Paper in preparation</span>
                </div>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed max-w-3xl mb-6">
              A browser-native, multi-decade viewer for solar flare data. Open-access, multi-instrument quick-look analysis on a shared timeline.
            </p>
            <div className="flex items-center gap-4 pt-6 border-t border-slate-800/50">
              <a href="https://solar.openmonitor.org/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium text-amber-500 bg-amber-500/10 hover:bg-amber-500/20 px-4 py-2 rounded-lg border border-amber-500/30 transition-colors">
                <ExternalLink size={16} />
                <span>Visit Solar OpenMonitor</span>
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
