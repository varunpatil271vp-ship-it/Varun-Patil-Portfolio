/** Site-wide contact and identity (from final résumé). */
export const siteContact = {
  name: 'Varun Narendra Patil',
  email: 'varunpatil271.vp@gmail.com',
  phoneDisplay: '(562) 583-6346',
  phoneTel: '+15625836346',
  linkedIn: 'https://www.linkedin.com/in/varun-patil-b4530a327',
  location: 'Long Beach, CA',
  specialization: 'Thermal, Design and Manufacturing',
  degreeLine: 'M.S. Mechanical Engineering',
  educationMs: 'Aug 2024 - Dec 2026 (Expected)',
  educationBe: 'Jun 2019 - Jun 2023',
} as const;

/** Three labeled battery/research results used site-wide. */
export const batteryResultLabels = {
  benchTesting:
    'Bench testing: At 10,000 s and ~20.5 W, wall temperature 40.5 °C with PCM + EG + thermosyphon versus 44.4 °C with PCM alone.',
  fluentSimulation:
    'Fluent simulation: 1.4 mm PCM/graphite wrap lowered peak battery-core temperature by 9.7 °C at 720 s versus the battery-only case.',
  publishedBenchmarking:
    'Published-case benchmarking: two Fluent cases within 0.90 K of published results at 720 s.',
} as const;
