export type ProjectCategory = 'Thermal Systems' | 'Optimization & Design' | 'Experimental Research' | 'Manufacturing & Prototyping' | 'Materials / Testing';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  shortSummary: string;
  tools: string[];
  outcome: string;
  /** Hero / card image */
  image: string;
  /** Optional gallery for project detail "Visuals" section (all images shown in order) */
  gallery?: string[];
  period: string;
  /** DOI or journal page when the work is published */
  publicationUrl?: string;
}

/** Ongoing first, then completed projects from newest to oldest. */
export const projects: Project[] = [
  {
    id: 'ev-btms-pcm',
    title: 'Passive EV Battery Thermal Management System (PCM + Two-Phase Thermosyphon)',
    category: 'Thermal Systems',
    shortSummary:
      'Master’s thesis project: experimental and numerical study of PureTemp® 37 PCM, expanded graphite, and a passive two-phase thermosyphon for EV battery-cell thermal management.',
    tools: ['ANSYS Fluent', 'SolidWorks', 'LabVIEW / DAQ', 'PCM + EG composites', 'MATLAB'],
    outcome:
      'Bench testing: at 10,000 s ~20.5 W, wall 40.5 °C with PCM+EG+thermosyphon vs 44.4 °C PCM alone. Fluent simulation: 1.4 mm PCM/graphite wrap −9.7 °C peak core at 720 s vs battery-only. Published-case benchmarking: two Fluent cases within 0.90 K of published at 720 s.',
    image: '/images/ev-btms-01-prototype.png',
    gallery: [
      '/images/ev-btms-01-prototype.png',
      '/images/ev-btms-02-setup.png',
      '/images/ev-btms-03-setup.png',
      '/images/ev-btms-04-wall-temperature.png',
      '/images/ev-btms-05-puretemp-pcm.png',
      '/images/ev-btms-06-tmc-refrigerant.png',
    ],
    period: 'Aug 2025 - Oct 2026',
  },
  {
    id: 'ml-flow-boiling',
    title: 'ML Prediction of Flow-Boiling Heat Transfer Coefficient (Micro/Mini Tubes)',
    category: 'Experimental Research',
    shortSummary:
      'Two-part ML framework for saturated flow-boiling HTC (literature-scale models + annular-flow surrogates). Published in International Journal of Thermofluids (2026); related dryout-aware correlation in International Journal of Heat and Mass Transfer (2027).',
    tools: ['MATLAB', 'ML (RF, GBM, SVM, DLNN)', 'CoolProp', 'Data mining'],
    outcome:
      'Two peer-reviewed papers (2026–2027). IJFT ML models: best MAPE ~4.3–6.4% with R² ≥ 0.993. IJHMT dryout-aware correlation: overall MAPE 17.81% on 18,833 points.',
    publicationUrl: 'https://doi.org/10.1016/j.ijft.2026.101630',
    image: '/images/ml-flow-boiling-07.png',
    gallery: [
      '/images/ml-flow-boiling-01.png',
      '/images/ml-flow-boiling-02.png',
      '/images/ml-flow-boiling-03.png',
      '/images/ml-flow-boiling-04.png',
      '/images/ml-flow-boiling-05.png',
      '/images/ml-flow-boiling-06.png',
      '/images/ml-flow-boiling-07.png',
    ],
    period: 'Published 2026',
  },
  {
    id: 'scooter-topology',
    title: 'Electric Scooter Topology Optimization',
    category: 'Optimization & Design',
    shortSummary:
      'Autodesk Fusion 360 chassis CAD and Altair Inspire topology optimization of electric scooter components (fork leg, handlebars, deck), targeting mass reduction with maintained structural performance.',
    tools: ['Autodesk Fusion 360', 'Altair Inspire', 'FEA'],
    outcome:
      '~40% total mass reduction while maintaining structural performance; fork leg alone ~69% weight reduction (3.6 kg → 1.1 kg). Aluminum 6061-T6.',
    image: '/images/scooter-1.png',
    gallery: [
      '/images/scooter-1.png',
      '/images/scooter-2.png',
      '/images/scooter-3.png',
      '/images/scooter-4.png',
    ],
    period: 'Aug 2025 - Dec 2025',
  },
  {
    id: 'pool-flow-boiling',
    title: 'Pool Boiling, Flow Boiling & Multiphase Flow',
    category: 'Experimental Research',
    shortSummary:
      'Research support for pool- and flow-boiling setups: piping/pump/accumulator/flowmeter integration, heater and seal assembly, SS304/AL6061 test-section and flange fabrication, and thermocouple/pressure-transducer installation.',
    tools: ['Fusion 360', 'CNC / milling', 'Piping assembly', 'Instrumentation'],
    outcome:
      'Assisted apparatus and piping assembly; copper and ITO-sapphire heater/seal assembly; test-section and flange fabrication support; K-type thermocouple and pressure-transducer installation for boiling experiments.',
    image: '/images/pool-flow-boiling-1.png',
    gallery: [
      '/images/pool-flow-boiling-1.png',
      '/images/pool-flow-boiling-2.png',
      '/images/pool-flow-boiling-3.png',
      '/images/pool-flow-boiling-4.png',
    ],
    period: 'Mar 2025 - Present',
  },
  {
    id: 'polyurethane-composites',
    title: '3D-Printed Stretchable Substrates for Thermoelectric Devices',
    category: 'Materials / Testing',
    shortSummary:
      'MAE 524 Design of Experiments: 45-specimen 3×3 full factorial on 3D-printed polyurethane films; BiSlide tensile tests and Minitab ANOVA/regression on formulation and thickness effects.',
    tools: [
      'Hyrel 30M extrusion printing',
      'BiSlide tensile testing',
      'Minitab (DOE / ANOVA / regression)',
    ],
    outcome:
      'BiSlide tests at 1 mm/min on 45 films; Minitab ANOVA and regression identified formulation and thickness effects/interactions on rupture time. Strongest tear resistance at water:PU 5:1 with low nominal and high measured thickness.',
    image: '/images/pu-films-02-extrusion-print.png',
    gallery: [
      '/images/pu-films-01-hyrel-30m.png',
      '/images/pu-films-02-extrusion-print.png',
      '/images/pu-films-03-bislide-side.png',
      '/images/pu-films-04-bislide-top.png',
      '/images/pu-films-05-main-effects.png',
      '/images/pu-films-06-contour-5to1.png',
    ],
    period: 'Jan 2025 - May 2025',
    publicationUrl: '/reports/MAE524-Team6-Final-Report.pdf',
  },
];

export function getProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}
