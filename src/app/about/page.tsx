'use client';

import { motion } from 'framer-motion';
import { PageTransition } from '@/components/PageTransition';
import { Cpu, Factory, FlaskConical, LineChart } from 'lucide-react';
import { batteryResultLabels, siteContact } from '@/data/site';

const pillars = [
  {
    icon: Cpu,
    title: 'Design & Simulation',
    text: 'CAD-driven design and transient thermal/phase-change CFD to bridge concept and validation.',
  },
  {
    icon: Factory,
    title: 'Manufacturing & Prototyping',
    text: 'From CNC-machined test sections and 3D-printed supports to documented build procedures.',
  },
  {
    icon: FlaskConical,
    title: 'Experimental Validation',
    text: 'Instrumentation, DAQ logging, calibration, and repeatable tests on battery surrogates and boiling setups.',
  },
  {
    icon: LineChart,
    title: 'Optimization & Data',
    text: 'Thermal-fluid optimization, DOE/ANOVA, and data-driven design decisions.',
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.h1
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          About
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-slate-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          I am pursuing an M.S. in Mechanical Engineering at California State University, Long Beach
          ({siteContact.educationMs}), specializing in {siteContact.specialization}. My work focuses
          on battery thermal management, phase-change and thermosyphon systems, boiling experiments,
          and translating thermal designs into instrumented prototypes and validated tests.
        </motion.p>

        <motion.div
          className="mt-8 space-y-2 rounded-xl border border-accent-cyan/20 bg-slate-900/40 p-5 text-sm text-slate-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <p>{batteryResultLabels.benchTesting}</p>
          <p>{batteryResultLabels.fluentSimulation}</p>
          <p>{batteryResultLabels.publishedBenchmarking}</p>
        </motion.div>

        <motion.div
          className="mt-12 grid gap-6 sm:grid-cols-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {pillars.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/10 bg-slate-900/50 p-6 card-hover"
            >
              <item.icon className="h-10 w-10 text-accent-cyan" />
              <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.text}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="mt-12 rounded-xl border border-white/10 bg-slate-900/50 p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold text-white">Education</h2>
          <p className="mt-2 text-slate-400">
            <strong className="text-white">M.S. Mechanical Engineering</strong> (
            {siteContact.specialization}), California State University, Long Beach ·{' '}
            {siteContact.educationMs}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Master&apos;s thesis project: EV battery thermal management using PCM and a thermosyphon
            (Aug 2025 - Oct 2026); Chair: Dr. Paul O. Ayegba.
          </p>
          <p className="mt-2 text-slate-400">
            <strong className="text-white">B.E. Mechanical Engineering</strong>, Dr. A.P.J. Abdul
            Kalam University, Indore, India · {siteContact.educationBe}
          </p>
        </motion.div>
      </div>
    </PageTransition>
  );
}
