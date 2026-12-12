export interface ThesisEntry {
  id: string;
  kind: 'author' | 'contributor';
  title: string;
  author: string;
  degree: string;
  institution: string;
  year: string;
  chair: string;
  committee?: string[];
  summary: string;
  /** Local PDF under /public when hosting is allowed */
  pdfUrl?: string;
  projectId?: string;
  /** Short note when role is contributor (refine with user) */
  contributionNote?: string;
}

export const theses: ThesisEntry[] = [
  {
    id: 'varun-ev-btms-thesis',
    kind: 'author',
    title:
      'Investigation of Electric-Vehicle Battery Thermal Management Using Phase-Change Material, Expanded Graphite, and a Passive Two-Phase Thermosyphon',
    author: 'Varun Narendra Patil',
    degree: 'M.S. Mechanical Engineering',
    institution: 'California State University, Long Beach',
    year: 'Aug 2025 - Oct 2026 (thesis project); degree Expected Dec 2026',
    chair: 'Paul O. Ayegba, Ph.D.',
    committee: ['Laura Sandoval, Ph.D.', 'Jingyi Zeng, Ph.D.'],
    projectId: 'ev-btms-pcm',
    pdfUrl: '/thesis/Varun_Narendra_Patil_Thesis.pdf',
    summary:
      'Experimental and numerical study of an electrically heated battery-cell surrogate cooled with PureTemp® 37 PCM, expanded graphite (EG), and a passive two-phase thermosyphon. Bench testing: at 10,000 s ~20.5 W, wall 40.5 °C with PCM+EG+thermosyphon vs 44.4 °C PCM alone. Fluent simulation: 1.4 mm PCM/graphite wrap −9.7 °C peak core at 720 s vs battery-only. Published-case benchmarking: two Fluent cases within 0.90 K of published at 720 s.',
  },
  {
    id: 'rayan-pool-boiling-thesis',
    kind: 'contributor',
    title:
      'Moderate Pressure Pool Boiling on Copper and Experimental Observation of Microlayer Disappearance',
    author: 'Rayan Mohammed Abdul Quddus',
    degree: 'M.S. Aerospace Engineering',
    institution: 'California State University, Long Beach',
    year: 'December 2026',
    chair: 'Paul O. Ayegba, Ph.D.',
    committee: ['Navdeep Singh Dhillon, Ph.D.', 'Jingyi Zeng, Ph.D.'],
    projectId: 'pool-flow-boiling',
    contributionNote:
      'Coauthor-adjacent experimental support: apparatus and piping assembly; copper and ITO-coated sapphire heater/seal assembly (PTFE gaskets, RTV silicone); SS304/AL6061 test-section and flange fabrication support; K-type thermocouple and pressure-transducer installation.',
    summary:
      'Two related experiments: (1) vertical pool boiling on copper up to 8 bar with high-speed imaging, MATLAB post-processing, and U-Net analysis of bubble dynamics (departure diameter decreases and nucleation site density increases with pressure; boiling curves shift left). (2) Horizontal pool boiling on a sapphire heater to observe microlayer persistence; microlayers generally persisted until ~4.2 bar and narrowed with pressure; beyond ~4.3 bar evaporative heat flux was primarily contact-line driven.',
  },
];
