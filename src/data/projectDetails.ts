export const projectDetails: Record<string, {
  problem?: string;
  objective?: string;
  role?: string;
  process?: string;
  learnings?: string;
}> = {
  'ev-btms-pcm': {
    problem:
      'EV battery packs require tight thermal control. Conventional BTMSs often rely on pumps or fans, adding parasitic load and complexity.',
    objective:
      'Investigate thermal response of an electrically heated battery-cell surrogate with PureTemp® 37 PCM, expanded graphite, and a passive two-phase thermosyphon, and compare configurations experimentally and with transient Fluent PCM-wrap studies.',
    role: 'M.S. thesis author under Dr. Paul O. Ayegba; research assistant for design, fabrication, instrumentation, testing, and Fluent/MATLAB analysis. Led a team of 5 undergraduates on benchtop thermal prototypes, cutting build time ~30% and cost ~10× with SolidWorks, CNC aluminum, and 3D printing.',
    process:
      'Designed two cooling rigs in SolidWorks; fabricated acrylic/aluminum enclosures, copper thermosyphon loops, and 3D-printed coil supports; prepared 5 wt.% EG/PCM; tested five configurations at ~20.5 W. Instrumented with eight K-type thermocouples and a loop-pressure transducer (LabVIEW, MCC USB-TC, NI DAQ ~3 Hz). Developed four transient 3D Fluent models for PCM properties/thickness; benchmarked two cases against published 720 s results.',
    learnings:
      'Bench testing: at 10,000 s ~20.5 W, wall 40.5 °C with PCM+EG+thermosyphon vs 44.4 °C PCM alone. Fluent simulation: 1.4 mm PCM/graphite wrap −9.7 °C peak core at 720 s vs battery-only. Published-case benchmarking: two Fluent cases within 0.90 K of published at 720 s.',
  },
  'scooter-topology': {
    problem:
      'Electric scooter components can be over-designed; topology optimization can reduce mass while preserving strength and manufacturability.',
    objective:
      'Optimize three components (fork leg, handlebars, deck) using Autodesk Fusion 360 CAD and Altair Inspire to reduce total mass while maintaining design constraints.',
    role: 'Team member (with David Rodriguez and Patel Heer); responsible for one of the three parts; contributed to design space setup, load definition, and optimization runs.',
    process:
      'Assembly selection (EV Iscooter); part assignment (Handle Bar, Deck, Fork Leg); Fusion 360 CAD; Altair Inspire optimization with defined loads (e.g., 200 lb rider assumption) and supports; material Aluminum 6061-T6; cleanup and export of optimized geometry.',
    learnings:
      '~40% total mass reduction; fork leg alone ~69% weight reduction (3.6 kg → 1.1 kg). Trade-offs between optimization time, software stability, and design cleanup for manufacturing.',
  },
  'ml-flow-boiling': {
    problem:
      'Flow-boiling heat transfer coefficients are difficult to predict across broad operating conditions; classical correlations lose accuracy on multi-fluid, multi-geometry databases, especially near dryout.',
    objective:
      'Develop physics-informed ML models and annular-flow surrogates for HTC prediction, and a dryout-aware empirical correlation for smooth circular micro/mini tubes.',
    role: 'Coauthor on both peer-reviewed papers with Dr. Ayegba’s group.',
    process:
      'IJFT (2026): literature-scale ML on 20,891 HTC points from 83 studies, plus chained annular-flow surrogate (waves → shear → HTC). IJHMT (2027): dryout-aware closed-form correlation on 18,833 points from 78 sources with separate micro/mini and pre-dryout/dryout-region branches.',
    learnings:
      'Physics-aligned features and flexible ML outperform universal correlations on broad databases; dryout-aware branching improves interpretability and accuracy versus classical operating-variable correlations.',
  },
  'pool-flow-boiling': {
    objective:
      'Support pool- and flow-boiling experimental facilities through apparatus assembly, heater/seal preparation, test-section fabrication, and instrumentation.',
    role: 'Research Assistant supporting boiling-lab hardware and instrumentation (coauthor-adjacent experimental support).',
    process:
      'Integrated piping, centrifugal pump, pressure accumulator, and flowmeter. Assembled copper and ITO-coated sapphire heaters with PTFE gaskets and RTV silicone seals. Supported SS304 and AL6061 test-section and flange fabrication (Fusion 360, CNC, milling, drilling, boring, tapping). Installed K-type thermocouples and pressure transducers.',
    learnings:
      'Reliable boiling data depends on careful piping/heater sealing, accurate instrumentation, and repeatable fabrication of high-pressure/high-temperature test sections.',
  },
  'polyurethane-composites': {
    problem:
      '3D-printed polyurethane films for flexible/thermoelectric substrates need consistent tear resistance; formulation and thickness interact in nonlinear ways.',
    objective:
      'Use a 3×3 full factorial DOE and Minitab ANOVA/regression to evaluate water:PU ratio and thickness effects on rupture time.',
    role:
      'Team 6 (MAE 524): contributed to fabrication, BiSlide tensile testing, DOE analysis in Minitab, and the final report.',
    process:
      'Printed 45 one-layer films across three ratios and three nominal thicknesses; BiSlide tensile tests at 1 mm/min; Minitab ANOVA and regression for main effects and interactions; response-surface follow-up with measured thickness.',
    learnings:
      'Formulation and thickness interact; strongest tear resistance at high water:PU (5:1) with low nominal and high measured thickness.',
  },
};
