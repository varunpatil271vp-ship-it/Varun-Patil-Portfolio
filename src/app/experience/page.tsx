'use client';

import { motion } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { Calendar, MapPin } from 'lucide-react';

const roles = [
  {
    title: 'Research Assistant',
    org: 'California State University, Long Beach',
    location: 'Long Beach, CA',
    period: 'Mar 2025 - Present',
    progression:
      'Progression: Volunteer Research Assistant (Mar–Jul 2025) → Graduate Research Assistant (Jul 2025–Present).',
    bullets: [
      'Developed four transient 3D ANSYS Fluent models to assess phase-change material (PCM) properties and layer thickness. Predicted a 9.7 °C lower peak battery-core temperature at 720 s with a 1.4 mm PCM/graphite wrap versus the battery-only case.',
      'Benchmarked two Fluent cases within 0.90 K of published results at 720 s and analyzed PCM liquid fraction in MATLAB.',
      'Designed two battery-cooling rigs in SolidWorks and fabricated acrylic/aluminum enclosures, copper thermosyphon loops, and 3D-printed coil supports. Prepared a 5 wt.% expanded-graphite/PCM composite and tested five configurations with and without PCM at approximately 20.5 W using an electrically heated battery-cell surrogate.',
      'Installed eight K-type thermocouples on surrogate walls and copper pipes and added a loop-pressure transducer. Used LabVIEW, MCC USB-TC, and NI DAQ to log temperature at approximately 3 Hz and monitor absolute loop pressure.',
      'Helped integrate piping, a centrifugal pump, a pressure accumulator, and a flowmeter into the pool and flow boiling setup. Assisted with assembling copper and ITO-coated sapphire heaters using PTFE gaskets and RTV silicone seals.',
      'Supported SS304 and AL6061 test-section and flange fabrication using Autodesk Fusion 360, CNC machining, conventional milling, drilling, boring, tapping, and stock preparation. Helped install K-type thermocouples and pressure transducers.',
      'Troubleshot and repaired 3D printers and a nanoindenter to support prototype fabrication and materials testing.',
      'Led a team of 5 undergraduates from design concepts through prototyping and instrumentation of benchtop thermal systems.',
      'Designed, built, and tested flow-loop test-section prototypes using SolidWorks, CNC-machined aluminum, and 3D printing (PLA, PC), reducing build time by 30% and cost by 10× while maintaining measurement accuracy.',
    ],
    tags: ['BTMS', 'PCM', 'Thermosyphon', 'ANSYS Fluent', 'LabVIEW', 'SolidWorks', 'Fusion 360', 'Boiling', 'CNC', '3D Printing'],
  },
  {
    title: 'Research Mentor',
    org: 'California State University, Long Beach',
    location: 'Long Beach, CA',
    period: 'Mar 2025 - Oct 2026',
    progression: null,
    bullets: [
      'Mentored a five-student undergraduate team that won first prize for its final senior design project.',
      'Supported three undergraduate students developing a GPU cooling system using a deionized-water thermosyphon.',
      'Guided an undergraduate honours thesis investigating composite materials to improve thermal conductivity and heat transfer.',
    ],
    tags: ['Mentorship', 'Undergraduate Research', 'Thermal Systems'],
  },
  {
    title: 'Thermal Engineer - Boiler Operations',
    org: 'Aryan Paper Mill Pvt. Ltd.',
    location: 'Gujarat, India',
    period: 'Jul 2023 - Jun 2024',
    progression: null,
    bullets: [
      'Researched impulse and reaction steam turbines and recommended replacing the mill’s impulse turbine with a reaction turbine. The approved proposal projected a ~3.5% power gain from this recommendation, from 4.88 MW to about 5.05 MW.',
      'Played a key role in an atmospheric fluidized bed combustion (AFBC) boiler upgrade that increased steam generation capacity by 28%, from 25 to 32 metric tons per hour. The mill used the steam for onsite power generation and paper drying.',
      'Used the distributed control system (DCS) and field instruments to monitor steam pressure, temperature, flow, and drum level. Tracked furnace draft, bed temperature, and fuel feed, and recorded readings in boiler shift logs.',
      'Monitored inlet and extraction steam pressure, temperature, and flow at the turbine-generator. Tracked turbine vibration, bearing temperature, lube oil pressure, condenser vacuum, and generator load during onsite power generation.',
      'Inspected forced-draft, induced-draft, and primary-air fans, the air preheater, and economizer. Reported abnormal conditions and assisted with root-cause analysis of boiler and steam-system faults affecting steam supply.',
      'Supported preventive maintenance on boiler and steam-system equipment and assisted senior engineers with boiler and turbine start-up, generator synchronization, and shutdown. Maintained turbine operating and generation reports.',
    ],
    tags: ['AFBC Boiler', 'Steam Turbine', 'DCS', 'Power Generation', 'Preventive Maintenance'],
  },
];

export default function ExperiencePage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.h1
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Experience
        </motion.h1>
        <motion.p
          className="mt-2 text-slate-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Research, mentoring, and thermal engineering in boiler and turbine operations.
        </motion.p>

        <div className="mt-12 space-y-10">
          {roles.map((role, i) => (
            <motion.article
              key={`${role.title}-${role.period}`}
              className="rounded-xl border border-white/10 bg-slate-900/50 p-6 card-hover"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 * (i + 1) }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-semibold text-white">{role.title}</h2>
                  <p className="text-accent-cyan">{role.org}</p>
                  {role.progression && (
                    <p className="mt-1 text-sm text-slate-500">{role.progression}</p>
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {role.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {role.location}
                  </span>
                </div>
              </div>
              <ul className="mt-4 list-inside list-disc space-y-2 text-slate-400">
                {role.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
