// src/components/StandardModelLibrary.tsx

import { useState, useEffect } from 'react';
import { X, Atom, Zap, Activity, ChevronRight, ChevronLeft, Hexagon, Layers, ArrowLeft } from 'lucide-react';

const elementaryParticles = [
  {
    id: 'up',
    symbol: 'u',
    antiSymbol: 'ū',
    name: 'Up Quark',
    antiName: 'Anti-Up Quark',
    type: 'quark',
    generation: 1,
    charge: '+2/3',
    antiCharge: '-2/3',
    spin: '1/2',
    mass: '2.2 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1/3',
      isospin: '1/2',
      isospinZ: '+1/2',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      topness: '0',
      parity: '+',
      colorCharge: 'r, g, b'
    },
    antiQuantumNumbers: {
      baryonNumber: '-1/3',
      isospin: '1/2',
      isospinZ: '-1/2',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      topness: '0',
      parity: '+',
      colorCharge: 'r̄, ḡ, b̄'
    },
    ckmTransitions: {
      favored: { target: 'd', label: 'u ↔ d', strength: '|Vud| ≈ 0.974' },
      suppressed: { target: 's', label: 'u ↔ s', strength: '|Vus| ≈ 0.225' },
      rare: { target: 'b', label: 'u ↔ b', strength: '|Vub| ≈ 0.004' }
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 1.26 × 10⁻⁵', detail: 'Coupling to Higgs field' },
    desc: 'The lightest of all quarks. Along with the down quark, it forms the protons and neutrons of atomic nuclei.',
    color: 'bg-fuchsia-600',
    glow: 'shadow-fuchsia-500/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'down',
    symbol: 'd',
    antiSymbol: 'd̄',
    name: 'Down Quark',
    antiName: 'Anti-Down Quark',
    type: 'quark',
    generation: 1,
    charge: '-1/3',
    antiCharge: '+1/3',
    spin: '1/2',
    mass: '4.7 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1/3',
      isospin: '1/2',
      isospinZ: '-1/2',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      topness: '0',
      parity: '+',
      colorCharge: 'r, g, b'
    },
    antiQuantumNumbers: {
      baryonNumber: '-1/3',
      isospin: '1/2',
      isospinZ: '+1/2',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      topness: '0',
      parity: '+',
      colorCharge: 'r̄, ḡ, b̄'
    },
    ckmTransitions: {
      favored: { target: 'u', label: 'd ↔ u', strength: '|Vud| ≈ 0.974' },
      suppressed: { target: 'c', label: 'd ↔ c', strength: '|Vcd| ≈ 0.225' },
      rare: { target: 't', label: 'd ↔ t', strength: '|Vtd| ≈ 0.009' }
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 2.70 × 10⁻⁵', detail: 'Coupling to Higgs field' },
    desc: 'Slightly heavier than the up quark. It is the second constituent of nucleons (protons/neutrons).',
    color: 'bg-fuchsia-600',
    glow: 'shadow-fuchsia-500/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'charm',
    symbol: 'c',
    antiSymbol: 'c̄',
    name: 'Charm Quark',
    antiName: 'Anti-Charm Quark',
    type: 'quark',
    generation: 2,
    charge: '+2/3',
    antiCharge: '-2/3',
    spin: '1/2',
    mass: '1.27 GeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1/3',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '+1',
      bottomness: '0',
      topness: '0',
      parity: '+',
      colorCharge: 'r, g, b'
    },
    antiQuantumNumbers: {
      baryonNumber: '-1/3',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '-1',
      bottomness: '0',
      topness: '0',
      parity: '+',
      colorCharge: 'r̄, ḡ, b̄'
    },
    ckmTransitions: {
      favored: { target: 's', label: 'c ↔ s', strength: '|Vcs| ≈ 0.973' },
      suppressed: { target: 'd', label: 'c ↔ d', strength: '|Vcd| ≈ 0.225' },
      rare: { target: 'b', label: 'c ↔ b', strength: '|Vcb| ≈ 0.041' }
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 7.3 × 10⁻³', detail: 'Coupling to Higgs field' },
    desc: 'Much heavier than the first generation quarks. Discovered in 1974 during the "November Revolution" of particle physics.',
    color: 'bg-fuchsia-700',
    glow: 'shadow-fuchsia-600/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'strange',
    symbol: 's',
    antiSymbol: 's̄',
    name: 'Strange Quark',
    antiName: 'Anti-Strange Quark',
    type: 'quark',
    generation: 2,
    charge: '-1/3',
    antiCharge: '+1/3',
    spin: '1/2',
    mass: '96 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1/3',
      isospin: '0',
      isospinZ: '0',
      strangeness: '-1',
      charm: '0',
      bottomness: '0',
      topness: '0',
      parity: '+',
      colorCharge: 'r, g, b'
    },
    antiQuantumNumbers: {
      baryonNumber: '-1/3',
      isospin: '0',
      isospinZ: '0',
      strangeness: '+1',
      charm: '0',
      bottomness: '0',
      topness: '0',
      parity: '+',
      colorCharge: 'r̄, ḡ, b̄'
    },
    ckmTransitions: {
      favored: { target: 'c', label: 's ↔ c', strength: '|Vcs| ≈ 0.973' },
      suppressed: { target: 'u', label: 's ↔ u', strength: '|Vus| ≈ 0.225' },
      rare: { target: 't', label: 's ↔ t', strength: '|Vts| ≈ 0.040' }
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 5.5 × 10⁻⁴', detail: 'Coupling to Higgs field' },
    desc: 'Found in Kaons. The first quark to introduce the property of "strangeness", necessitating a new quantum number.',
    color: 'bg-fuchsia-700',
    glow: 'shadow-fuchsia-600/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'top',
    symbol: 't',
    antiSymbol: 't̄',
    name: 'Top Quark',
    antiName: 'Anti-Top Quark',
    type: 'quark',
    generation: 3,
    charge: '+2/3',
    antiCharge: '-2/3',
    spin: '1/2',
    mass: '173 GeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1/3',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      topness: '+1',
      parity: '+',
      colorCharge: 'r, g, b'
    },
    antiQuantumNumbers: {
      baryonNumber: '-1/3',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      topness: '-1',
      parity: '+',
      colorCharge: 'r̄, ḡ, b̄'
    },
    ckmTransitions: {
      favored: { target: 'b', label: 't ↔ b', strength: '|Vtb| ≈ 0.999' },
      suppressed: { target: 's', label: 't ↔ s', strength: '|Vts| ≈ 0.040' },
      rare: { target: 'd', label: 't ↔ d', strength: '|Vtd| ≈ 0.009' }
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 0.99', detail: 'Near unity - heaviest particle' },
    decayModes: 't → Wb (≈100%) | t → Ws (<0.2%) | t → Wd (<0.02%)',
    width: '1.42 GeV',
    lifetime: '5 × 10⁻²⁵ s (decays before hadronizing)',
    discovered: '1995 (Fermilab)',
    desc: 'The most massive of all elementary particles. It decays so rapidly via the weak force that it cannot hadronize.',
    color: 'bg-fuchsia-800',
    glow: 'shadow-fuchsia-700/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'bottom',
    symbol: 'b',
    antiSymbol: 'b̄',
    name: 'Bottom Quark',
    antiName: 'Anti-Bottom Quark',
    type: 'quark',
    generation: 3,
    charge: '-1/3',
    antiCharge: '+1/3',
    spin: '1/2',
    mass: '4.18 GeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1/3',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '-1',
      topness: '0',
      parity: '+',
      colorCharge: 'r, g, b'
    },
    antiQuantumNumbers: {
      baryonNumber: '-1/3',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '+1',
      topness: '0',
      parity: '+',
      colorCharge: 'r̄, ḡ, b̄'
    },
    ckmTransitions: {
      favored: { target: 'c', label: 'b ↔ c', strength: '|Vcb| ≈ 0.041' },
      suppressed: { target: 'u', label: 'b ↔ u', strength: '|Vub| ≈ 0.004' },
      rare: { target: 't', label: 'b ↔ t', strength: '|Vtb| ≈ 0.999 (if energy allows)' }
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 0.024', detail: 'Coupling to Higgs field' },
    desc: 'Implies the existence of the top quark upon discovery. Vital for CP violation studies in B-meson decays.',
    color: 'bg-fuchsia-800',
    glow: 'shadow-fuchsia-700/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'electron_neutrino',
    symbol: 'νe',
    antiSymbol: 'ν̄e',
    name: 'Electron Neutrino',
    antiName: 'Electron Antineutrino',
    type: 'lepton',
    generation: 1,
    charge: '0',
    antiCharge: '0',
    spin: '1/2',
    mass: '< 1.1 eV/c²',
    interactions: ['Weak', 'Gravity'],
    quantumNumbers: {
      leptonNumber: '+1',
      electronNumber: '+1',
      muonNumber: '0',
      tauNumber: '0',
      weakIsospin: '1/2',
      weakIsospinZ: '+1/2',
      hypercharge: '-1'
    },
    antiQuantumNumbers: {
      leptonNumber: '-1',
      electronNumber: '-1',
      muonNumber: '0',
      tauNumber: '0',
      weakIsospin: '1/2',
      weakIsospinZ: '-1/2',
      hypercharge: '+1'
    },
    coupling: { label: 'Yukawa (y)', value: '< 10⁻¹¹', detail: 'Extremely weak (Dirac mass assumption)' },
    decayModes: 'Stable | Oscillates to νμ, ντ (flavor mixing)',
    lifetime: 'Stable',
    desc: 'Emitted during beta decay. Has an incredibly small non-zero mass and interacts only via the weak force.',
    color: 'bg-emerald-600',
    glow: 'shadow-emerald-500/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'electron',
    symbol: 'e⁻',
    antiSymbol: 'e⁺',
    name: 'Electron',
    antiName: 'Positron',
    type: 'lepton',
    generation: 1,
    charge: '-1',
    antiCharge: '+1',
    spin: '1/2',
    mass: '0.511 MeV/c²',
    interactions: ['Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      leptonNumber: '+1',
      electronNumber: '+1',
      muonNumber: '0',
      tauNumber: '0',
      weakIsospin: '1/2',
      weakIsospinZ: '-1/2',
      hypercharge: '-1'
    },
    antiQuantumNumbers: {
      leptonNumber: '-1',
      electronNumber: '-1',
      muonNumber: '0',
      tauNumber: '0',
      weakIsospin: '1/2',
      weakIsospinZ: '+1/2',
      hypercharge: '+1'
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 2.9 × 10⁻⁶', detail: 'Sets atomic scale size' },
    decayModes: 'Stable (lightest charged lepton)',
    lifetime: 'Stable (τ > 6.6 × 10²⁸ yr)',
    magneticMoment: '-9.284 × 10⁻²⁴ J/T (g ≈ 2.002)',
    desc: 'The familiar carrier of electricity and chemical bonding. A stable lepton acting as the point particle prototype.',
    color: 'bg-emerald-600',
    glow: 'shadow-emerald-500/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'muon_neutrino',
    symbol: 'νμ',
    antiSymbol: 'ν̄μ',
    name: 'Muon Neutrino',
    antiName: 'Muon Antineutrino',
    type: 'lepton',
    generation: 2,
    charge: '0',
    antiCharge: '0',
    spin: '1/2',
    mass: '< 0.17 MeV/c²',
    interactions: ['Weak', 'Gravity'],
    quantumNumbers: {
      leptonNumber: '+1',
      electronNumber: '0',
      muonNumber: '+1',
      tauNumber: '0',
      weakIsospin: '1/2',
      weakIsospinZ: '+1/2',
      hypercharge: '-1'
    },
    antiQuantumNumbers: {
      leptonNumber: '-1',
      electronNumber: '0',
      muonNumber: '-1',
      tauNumber: '0',
      weakIsospin: '1/2',
      weakIsospinZ: '-1/2',
      hypercharge: '+1'
    },
    coupling: { label: 'Yukawa (y)', value: 'Very Small', detail: 'Neutrino mass mechanism debated' },
    decayModes: 'Stable | Oscillates to νe, ντ (flavor mixing)',
    lifetime: 'Stable',
    desc: 'Associated with muon interactions. Confirmed distinct from the electron neutrino in 1962.',
    color: 'bg-emerald-700',
    glow: 'shadow-emerald-600/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'muon',
    symbol: 'μ⁻',
    antiSymbol: 'μ⁺',
    name: 'Muon',
    antiName: 'Antimuon',
    type: 'lepton',
    generation: 2,
    charge: '-1',
    antiCharge: '+1',
    spin: '1/2',
    mass: '105.7 MeV/c²',
    interactions: ['Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      leptonNumber: '+1',
      electronNumber: '0',
      muonNumber: '+1',
      tauNumber: '0',
      weakIsospin: '1/2',
      weakIsospinZ: '-1/2',
      hypercharge: '-1'
    },
    antiQuantumNumbers: {
      leptonNumber: '-1',
      electronNumber: '0',
      muonNumber: '-1',
      tauNumber: '0',
      weakIsospin: '1/2',
      weakIsospinZ: '+1/2',
      hypercharge: '+1'
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 6.0 × 10⁻⁴', detail: 'Coupling to Higgs field' },
    decayModes: 'μ⁻ → e⁻ν̄eνμ (≈100%)',
    lifetime: '2.20 × 10⁻⁶ s',
    magneticMoment: '-4.490 × 10⁻²⁶ J/T (g-2 anomaly)',
    desc: 'Similar to an electron but ~200x heavier. Unstable, decaying into an electron and neutrinos. "Who ordered that?" - Rabi.',
    color: 'bg-emerald-700',
    glow: 'shadow-emerald-600/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'tau_neutrino',
    symbol: 'ντ',
    antiSymbol: 'ν̄τ',
    name: 'Tau Neutrino',
    antiName: 'Tau Antineutrino',
    type: 'lepton',
    generation: 3,
    charge: '0',
    antiCharge: '0',
    spin: '1/2',
    mass: '< 18.2 MeV/c²',
    interactions: ['Weak', 'Gravity'],
    quantumNumbers: {
      leptonNumber: '+1',
      electronNumber: '0',
      muonNumber: '0',
      tauNumber: '+1',
      weakIsospin: '1/2',
      weakIsospinZ: '+1/2',
      hypercharge: '-1'
    },
    antiQuantumNumbers: {
      leptonNumber: '-1',
      electronNumber: '0',
      muonNumber: '0',
      tauNumber: '-1',
      weakIsospin: '1/2',
      weakIsospinZ: '-1/2',
      hypercharge: '+1'
    },
    coupling: { label: 'Yukawa (y)', value: 'Very Small', detail: 'Neutrino mass mechanism debated' },
    decayModes: 'Stable | Oscillates to νe, νμ (flavor mixing)',
    lifetime: 'Stable',
    desc: 'The last lepton to be discovered (2000). Associated with the heavy Tau lepton.',
    color: 'bg-emerald-800',
    glow: 'shadow-emerald-700/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'tau',
    symbol: 'τ⁻',
    antiSymbol: 'τ⁺',
    name: 'Tau',
    antiName: 'Antitau',
    type: 'lepton',
    generation: 3,
    charge: '-1',
    antiCharge: '+1',
    spin: '1/2',
    mass: '1.777 GeV/c²',
    interactions: ['Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      leptonNumber: '+1',
      electronNumber: '0',
      muonNumber: '0',
      tauNumber: '+1',
      weakIsospin: '1/2',
      weakIsospinZ: '-1/2',
      hypercharge: '-1'
    },
    antiQuantumNumbers: {
      leptonNumber: '-1',
      electronNumber: '0',
      muonNumber: '0',
      tauNumber: '-1',
      weakIsospin: '1/2',
      weakIsospinZ: '+1/2',
      hypercharge: '+1'
    },
    coupling: { label: 'Yukawa (y)', value: '≈ 0.01', detail: 'Coupling to Higgs field' },
    decayModes: 'τ⁻ → e⁻ν̄eντ (17.8%) | τ⁻ → μ⁻ν̄μντ (17.4%) | τ⁻ → hadrons + ντ (64.8%)',
    lifetime: '2.90 × 10⁻¹³ s',
    desc: 'The heaviest lepton, massive enough to decay into hadrons (quarks/mesons), unlike electrons or muons.',
    color: 'bg-emerald-800',
    glow: 'shadow-emerald-700/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'gluon',
    symbol: 'g',
    antiSymbol: 'g',
    name: 'Gluon',
    antiName: 'Gluon',
    type: 'gauge_boson',
    generation: null,
    charge: '0',
    antiCharge: '0',
    spin: '1',
    mass: '0',
    interactions: ['Strong'],
    quantumNumbers: {
      colorCharge: '8 types (color-anticolor)',
      cParity: '-1',
      parity: '-1',
      isospin: '0',
      strangeness: '0'
    },
    antiQuantumNumbers: {
      colorCharge: '8 types (anticolor-color)',
      cParity: '-1',
      parity: '-1',
      isospin: '0',
      strangeness: '0'
    },
    isSelfAntiparticle: true,
    coupling: { label: 'Strong (αs)', value: '≈ 0.118', detail: 'At Z-boson mass scale (running coupling)' },
    decayModes: 'g → qq̄ (hadronization) | g → gg (gluon splitting)',
    lifetime: 'Cannot exist free (confinement)',
    desc: 'The gauge boson of QCD. It carries color charge itself, leading to confinement and asymptotic freedom.',
    color: 'bg-rose-600',
    glow: 'shadow-rose-500/50',
    textColor: 'text-rose-200'
  },
  {
    id: 'photon',
    symbol: 'γ',
    antiSymbol: 'γ',
    name: 'Photon',
    antiName: 'Photon',
    type: 'gauge_boson',
    generation: null,
    charge: '0',
    antiCharge: '0',
    spin: '1',
    mass: '0',
    interactions: ['Electromagnetic'],
    quantumNumbers: {
      cParity: '-1',
      parity: '-1',
      isospin: '0',
      strangeness: '0',
      baryonNumber: '0',
      leptonNumber: '0'
    },
    antiQuantumNumbers: {
      cParity: '-1',
      parity: '-1',
      isospin: '0',
      strangeness: '0',
      baryonNumber: '0',
      leptonNumber: '0'
    },
    isSelfAntiparticle: true,
    coupling: { label: 'EM (α)', value: '≈ 1/137.036', detail: 'Fine-structure constant' },
    decayModes: 'Stable | Pair production (near nucleus): γ → e⁺e⁻ (>1.02 MeV) | γ → μ⁺μ⁻ (>211 MeV) | γ → τ⁺τ⁻ (>3.55 GeV)',
    lifetime: 'Stable',
    desc: 'The quantum of the electromagnetic field. Massless, traveling at c. Responsible for EM forces and light.',
    color: 'bg-rose-600',
    glow: 'shadow-rose-500/50',
    textColor: 'text-rose-200'
  },
  {
    id: 'z_boson',
    symbol: 'Z⁰',
    antiSymbol: 'Z⁰',
    name: 'Z Boson',
    antiName: 'Z Boson',
    type: 'gauge_boson',
    generation: null,
    charge: '0',
    antiCharge: '0',
    spin: '1',
    mass: '91.19 GeV/c²',
    interactions: ['Weak'],
    quantumNumbers: {
      weakIsospin: '1',
      weakIsospinZ: '0',
      parity: '-1 (vector)',
      cParity: '-1',
      isospin: '0',
      strangeness: '0'
    },
    antiQuantumNumbers: {
      weakIsospin: '1',
      weakIsospinZ: '0',
      parity: '-1 (vector)',
      cParity: '-1',
      isospin: '0',
      strangeness: '0'
    },
    isSelfAntiparticle: true,
    coupling: { label: 'Weak (g)', value: '≈ 0.65', detail: 'SU(2) gauge coupling' },
    decayModes: 'Z → qq̄ (69.9%) | Z → νν̄ (20.0%) | Z → e⁺e⁻ (3.36%) | Z → μ⁺μ⁻ (3.37%) | Z → τ⁺τ⁻ (3.37%)',
    width: '2.495 GeV',
    lifetime: '2.64 × 10⁻²⁵ s',
    discovered: '1983 (CERN)',
    desc: 'Neutral carrier of the weak force. Its discovery (along with W) confirmed the Electroweak unification.',
    color: 'bg-rose-600',
    glow: 'shadow-rose-500/50',
    textColor: 'text-rose-200'
  },
  {
    id: 'w_boson',
    symbol: 'W⁺',
    antiSymbol: 'W⁻',
    name: 'W⁺ Boson',
    antiName: 'W⁻ Boson',
    type: 'gauge_boson',
    generation: null,
    charge: '+1',
    antiCharge: '-1',
    spin: '1',
    mass: '80.38 GeV/c²',
    interactions: ['Weak', 'Electromagnetic'],
    quantumNumbers: {
      weakIsospin: '1',
      weakIsospinZ: '+1',
      parity: '-1 (vector)',
      isospin: '0',
      strangeness: '0'
    },
    antiQuantumNumbers: {
      weakIsospin: '1',
      weakIsospinZ: '-1',
      parity: '-1 (vector)',
      isospin: '0',
      strangeness: '0'
    },
    isSelfAntiparticle: false,
    coupling: { label: 'Weak (g)', value: '≈ 0.65', detail: 'SU(2) gauge coupling' },
    decayModes: 'W⁺ → e⁺νe (10.7%) | W⁺ → μ⁺νμ (10.6%) | W⁺ → τ⁺ντ (10.7%) | W⁺ → qq̄\' (67.6%)',
    width: '2.085 GeV',
    lifetime: '3.16 × 10⁻²⁵ s',
    discovered: '1983 (CERN)',
    desc: 'Charged carrier of the weak force. Responsible for flavor changing interactions (e.g., Beta decay).',
    color: 'bg-rose-600',
    glow: 'shadow-rose-500/50',
    textColor: 'text-rose-200'
  },
  {
    id: 'higgs',
    symbol: 'H⁰',
    antiSymbol: 'H⁰',
    name: 'Higgs Boson',
    antiName: 'Higgs Boson',
    type: 'scalar_boson',
    generation: null,
    charge: '0',
    antiCharge: '0',
    spin: '0',
    mass: '125.1 GeV/c²',
    interactions: ['Weak', 'Gravity', 'Yukawa'],
    quantumNumbers: {
      parity: '+1 (scalar)',
      cParity: '+1',
      isospin: '1/2',
      weakIsospinZ: '-1/2',
      hypercharge: '+1',
      baryonNumber: '0',
      leptonNumber: '0'
    },
    antiQuantumNumbers: {
      parity: '+1 (scalar)',
      cParity: '+1',
      isospin: '1/2',
      weakIsospinZ: '-1/2',
      hypercharge: '+1',
      baryonNumber: '0',
      leptonNumber: '0'
    },
    isSelfAntiparticle: true,
    coupling: { label: 'Self (λ)', value: '≈ 0.13', detail: 'Higgs quartic self-coupling' },
    decayModes: 'H → bb̄ (58%) | H → WW* (21%) | H → gg (8.2%) | H → ττ (6.3%) | H → cc̄ (2.9%) | H → ZZ* (2.6%) | H → γγ (0.23%)',
    width: '4.1 MeV',
    lifetime: '1.56 × 10⁻²² s',
    discovered: '2012 (CERN LHC)',
    desc: 'Excitation of the Higgs field. Its VEV breaks electroweak symmetry, giving mass to W/Z bosons and fermions.',
    color: 'bg-amber-500',
    glow: 'shadow-amber-400/50',
    textColor: 'text-amber-100'
  },
];

const baryons = [
  {
    id: 'proton',
    symbol: 'p',
    name: 'Proton',
    type: 'baryon',
    composition: 'uud',
    charge: '+1',
    spin: '1/2',
    mass: '938.3 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '1/2',
      isospinZ: '+1/2',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Stable (τ > 10³⁴ years)',
    magneticMoment: '2.793 μN',
    discovered: '1917 (Rutherford)',
    desc: 'The only stable hadron. Composed of two up quarks and one down quark. Forms the nucleus of Hydrogen.',
    color: 'bg-blue-600',
    glow: 'shadow-blue-500/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'neutron',
    symbol: 'n',
    name: 'Neutron',
    type: 'baryon',
    composition: 'udd',
    charge: '0',
    spin: '1/2',
    mass: '939.6 MeV/c²',
    interactions: ['Strong', 'Weak', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '1/2',
      isospinZ: '-1/2',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'n → p + e⁻ + ν̄e (β⁻ decay)',
    lifetime: '879.4 s (free)',
    magneticMoment: '-1.913 μN',
    discovered: '1932 (Chadwick)',
    desc: 'Slightly heavier than the proton. Free neutrons decay in ~15 minutes (Beta decay). Stabilized in nuclei.',
    color: 'bg-blue-600',
    glow: 'shadow-blue-500/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'lambda',
    symbol: 'Λ⁰',
    name: 'Lambda',
    type: 'baryon',
    composition: 'uds',
    charge: '0',
    spin: '1/2',
    mass: '1115.7 MeV/c²',
    interactions: ['Strong', 'Weak', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '0',
      isospinZ: '0',
      strangeness: '-1',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Λ → p + π⁻ (64%) | Λ → n + π⁰ (36%)',
    lifetime: '2.63 × 10⁻¹⁰ s',
    discovered: '1950 (cosmic rays)',
    desc: 'The lightest baryon containing a strange quark. Its discovery led to the concept of "Strangeness".',
    color: 'bg-blue-700',
    glow: 'shadow-blue-600/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'sigma_plus',
    symbol: 'Σ⁺',
    name: 'Sigma Plus',
    type: 'baryon',
    composition: 'uus',
    charge: '+1',
    spin: '1/2',
    mass: '1189.4 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '1',
      isospinZ: '+1',
      strangeness: '-1',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Σ⁺ → p + π⁰ (52%) | Σ⁺ → n + π⁺ (48%)',
    lifetime: '8.02 × 10⁻¹¹ s',
    discovered: '1953',
    desc: 'Part of the baryon octet. Contains two up quarks and one strange quark. Decays primarily to pπ⁰ or nπ⁺.',
    color: 'bg-blue-700',
    glow: 'shadow-blue-600/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'sigma_zero',
    symbol: 'Σ⁰',
    name: 'Sigma Zero',
    type: 'baryon',
    composition: 'uds',
    charge: '0',
    spin: '1/2',
    mass: '1192.6 MeV/c²',
    interactions: ['Strong', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '1',
      isospinZ: '0',
      strangeness: '-1',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Σ⁰ → Λ + γ (100%)',
    lifetime: '7.4 × 10⁻²⁰ s',
    discovered: '1956',
    desc: 'Same quark content as Λ⁰ but different isospin. Decays electromagnetically to Λ⁰ + photon, making it extremely short-lived.',
    color: 'bg-blue-700',
    glow: 'shadow-blue-600/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'sigma_minus',
    symbol: 'Σ⁻',
    name: 'Sigma Minus',
    type: 'baryon',
    composition: 'dds',
    charge: '-1',
    spin: '1/2',
    mass: '1197.4 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '1',
      isospinZ: '-1',
      strangeness: '-1',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Σ⁻ → n + π⁻ (99.8%)',
    lifetime: '1.48 × 10⁻¹⁰ s',
    discovered: '1953',
    desc: 'The negatively charged member of the Sigma triplet. Decays to nπ⁻ via the weak interaction.',
    color: 'bg-blue-700',
    glow: 'shadow-blue-600/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'xi_zero',
    symbol: 'Ξ⁰',
    name: 'Xi Zero',
    type: 'baryon',
    composition: 'uss',
    charge: '0',
    spin: '1/2',
    mass: '1314.9 MeV/c²',
    interactions: ['Strong', 'Weak', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '1/2',
      isospinZ: '+1/2',
      strangeness: '-2',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Ξ⁰ → Λ + π⁰ (99.5%)',
    lifetime: '2.90 × 10⁻¹⁰ s',
    discovered: '1952 (cosmic rays)',
    desc: 'Called "cascade" particle because it decays in steps. Contains two strange quarks, discovered in cosmic rays in 1952.',
    color: 'bg-blue-800',
    glow: 'shadow-blue-700/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'xi_minus',
    symbol: 'Ξ⁻',
    name: 'Xi Minus',
    type: 'baryon',
    composition: 'dss',
    charge: '-1',
    spin: '1/2',
    mass: '1321.7 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '1/2',
      isospinZ: '-1/2',
      strangeness: '-2',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Ξ⁻ → Λ + π⁻ (99.9%)',
    lifetime: '1.64 × 10⁻¹⁰ s',
    discovered: '1952',
    desc: 'The charged cascade baryon. Decays to Λ⁰π⁻, which then decays further - hence the "cascade" name.',
    color: 'bg-blue-800',
    glow: 'shadow-blue-700/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'delta_plus_plus',
    symbol: 'Δ⁺⁺',
    name: 'Delta Baryon',
    type: 'baryon',
    composition: 'uuu',
    charge: '+2',
    spin: '3/2',
    mass: '1232 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '3/2',
      isospinZ: '+3/2',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Δ⁺⁺ → p + π⁺ (99.4%)',
    width: '117 MeV (resonance)',
    discovered: '1952',
    desc: 'An excited state of the nucleon. Spin 3/2 indicates quark spins are aligned. Decays via strong force to pion+nucleon.',
    color: 'bg-blue-800',
    glow: 'shadow-blue-700/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'omega_minus',
    symbol: 'Ω⁻',
    name: 'Omega Minus',
    type: 'baryon',
    composition: 'sss',
    charge: '-1',
    spin: '3/2',
    mass: '1672.5 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '0',
      isospinZ: '0',
      strangeness: '-3',
      charm: '0',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Ω⁻ → Λ + K⁻ (68%) | Ω⁻ → Ξ⁰ + π⁻ (24%)',
    lifetime: '8.21 × 10⁻¹¹ s',
    discovered: '1964 (Brookhaven)',
    desc: 'Composed of three strange quarks. Its discovery was a triumph for the Quark Model (Eightfold Way prediction).',
    color: 'bg-blue-900',
    glow: 'shadow-blue-800/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'lambda_c',
    symbol: 'Λc⁺',
    name: 'Charmed Lambda',
    type: 'baryon',
    composition: 'udc',
    charge: '+1',
    spin: '1/2',
    mass: '2286.5 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '+1',
      bottomness: '0',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Many modes (pK⁻π⁺ common)',
    lifetime: '2.00 × 10⁻¹³ s',
    discovered: '1975',
    desc: 'The lightest charmed baryon. First observed in 1975. Contains one charm quark, decaying via the weak force.',
    color: 'bg-blue-900',
    glow: 'shadow-blue-800/50',
    textColor: 'text-blue-200'
  },
  {
    id: 'lambda_b',
    symbol: 'Λb⁰',
    name: 'Bottom Lambda',
    type: 'baryon',
    composition: 'udb',
    charge: '0',
    spin: '1/2',
    mass: '5619.6 MeV/c²',
    interactions: ['Strong', 'Weak', 'Gravity'],
    quantumNumbers: {
      baryonNumber: '+1',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '-1',
      parity: '+1',
      gParity: 'N/A'
    },
    decayModes: 'Many modes (Λc⁺ + X common)',
    lifetime: '1.47 × 10⁻¹² s',
    discovered: '1991 (CERN)',
    desc: 'The lightest baryon containing a bottom quark. Important for studying CP violation and rare decays at the LHC.',
    color: 'bg-blue-900',
    glow: 'shadow-blue-800/50',
    textColor: 'text-blue-200'
  }
];

const mesons = [
  {
    id: 'pion_plus',
    symbol: 'π⁺',
    name: 'Pion',
    type: 'meson',
    composition: 'ud̄',
    charge: '+1',
    spin: '0',
    mass: '139.6 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '1',
      isospinZ: '+1',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: 'N/A (charged)',
      gParity: '-1'
    },
    decayModes: 'π⁺ → μ⁺ + νμ (99.99%)',
    lifetime: '2.60 × 10⁻⁸ s',
    discovered: '1947 (Powell)',
    desc: 'The lightest hadron. Exchange of virtual pions explains the residual strong force binding nucleons.',
    color: 'bg-teal-600',
    glow: 'shadow-teal-500/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'pion_zero',
    symbol: 'π⁰',
    name: 'Neutral Pion',
    type: 'meson',
    composition: '(uū−dd̄)/√2',
    charge: '0',
    spin: '0',
    mass: '135.0 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '1',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: '+1',
      gParity: '-1'
    },
    decayModes: 'π⁰ → γ + γ (98.8%)',
    lifetime: '8.5 × 10⁻¹⁷ s',
    discovered: '1950',
    desc: 'Neutral pion, a superposition of quark states. Decays electromagnetically to two photons extremely quickly.',
    color: 'bg-teal-600',
    glow: 'shadow-teal-500/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'kaon_plus',
    symbol: 'K⁺',
    name: 'Kaon',
    type: 'meson',
    composition: 'us̄',
    charge: '+1',
    spin: '0',
    mass: '493.7 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '1/2',
      isospinZ: '+1/2',
      strangeness: '+1',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: 'N/A (charged)',
      gParity: 'N/A'
    },
    decayModes: 'K⁺ → μ⁺ + νμ (63.6%) | K⁺ → π⁺ + π⁰ (20.7%)',
    lifetime: '1.24 × 10⁻⁸ s',
    discovered: '1947 (cosmic rays)',
    desc: 'Contains a strange anti-quark. Kaon decay puzzles led to the discovery of Parity violation.',
    color: 'bg-teal-700',
    glow: 'shadow-teal-600/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'kaon_zero',
    symbol: 'K⁰',
    name: 'Neutral Kaon',
    type: 'meson',
    composition: 'ds̄',
    charge: '0',
    spin: '0',
    mass: '497.6 MeV/c²',
    interactions: ['Strong', 'Weak'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '1/2',
      isospinZ: '-1/2',
      strangeness: '+1',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: 'N/A (mixed)',
      gParity: 'N/A'
    },
    decayModes: 'Mixes into KS and KL states',
    lifetime: 'KS: 8.95×10⁻¹¹s | KL: 5.12×10⁻⁸s',
    discovered: '1947',
    desc: 'Exhibits particle-antiparticle mixing (K⁰-K̄⁰). CP violation was first discovered in neutral kaon system.',
    color: 'bg-teal-700',
    glow: 'shadow-teal-600/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'eta',
    symbol: 'η',
    name: 'Eta Meson',
    type: 'meson',
    composition: '(uū+dd̄−2ss̄)/√6',
    charge: '0',
    spin: '0',
    mass: '547.9 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: '+1',
      gParity: '+1'
    },
    decayModes: 'η → γ + γ (39%) | η → 3π⁰ (33%)',
    lifetime: '5.0 × 10⁻¹⁹ s',
    discovered: '1961',
    desc: 'A neutral meson that is a quantum superposition of quark-antiquark pairs. Decays primarily to photons.',
    color: 'bg-teal-700',
    glow: 'shadow-teal-600/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'rho',
    symbol: 'ρ⁺',
    name: 'Rho Meson',
    type: 'meson',
    composition: 'ud̄',
    charge: '+1',
    spin: '1',
    mass: '775.3 MeV/c²',
    interactions: ['Strong'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '1',
      isospinZ: '+1',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: 'N/A (charged)',
      gParity: '+1'
    },
    decayModes: 'ρ → π + π (99.9%)',
    width: '149.1 MeV (resonance)',
    discovered: '1961',
    desc: 'A vector meson (spin 1). Essentially an excited version of the Pion with parallel quark spins.',
    color: 'bg-teal-600',
    glow: 'shadow-teal-500/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'phi',
    symbol: 'φ',
    name: 'Phi Meson',
    type: 'meson',
    composition: 'ss̄',
    charge: '0',
    spin: '1',
    mass: '1019.5 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: '-1',
      gParity: '-1'
    },
    decayModes: 'φ → K⁺K⁻ (49%) | φ → KS KL (34%)',
    width: '4.25 MeV',
    discovered: '1963',
    desc: 'A hidden-strangeness meson. Decays are suppressed by the OZI rule, giving it a relatively narrow width.',
    color: 'bg-teal-700',
    glow: 'shadow-teal-600/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'd_meson',
    symbol: 'D⁺',
    name: 'D Meson',
    type: 'meson',
    composition: 'cd̄',
    charge: '+1',
    spin: '0',
    mass: '1869.7 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '1/2',
      isospinZ: '+1/2',
      strangeness: '0',
      charm: '+1',
      bottomness: '0',
      parity: '-1',
      cParity: 'N/A (charged)',
      gParity: 'N/A'
    },
    decayModes: 'Many modes (K̄⁰π⁺ common)',
    lifetime: '1.04 × 10⁻¹² s',
    discovered: '1976',
    desc: 'The lightest meson containing a charm quark. Important for studying charm physics and mixing phenomena.',
    color: 'bg-teal-800',
    glow: 'shadow-teal-700/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'j_psi',
    symbol: 'J/ψ',
    name: 'J/Psi',
    type: 'meson',
    composition: 'cc̄',
    charge: '0',
    spin: '1',
    mass: '3096.9 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: '-1',
      gParity: '-1'
    },
    decayModes: 'J/ψ → hadrons (88%) | J/ψ → e⁺e⁻ (6%)',
    width: '92.9 keV (very narrow)',
    discovered: '1974 (November Revolution)',
    desc: 'Charmonium state. Its discovery confirmed the existence of the Charm quark (November Revolution).',
    color: 'bg-teal-800',
    glow: 'shadow-teal-700/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'b_meson',
    symbol: 'B⁺',
    name: 'B Meson',
    type: 'meson',
    composition: 'ub̄',
    charge: '+1',
    spin: '0',
    mass: '5279.3 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '1/2',
      isospinZ: '+1/2',
      strangeness: '0',
      charm: '0',
      bottomness: '+1',
      parity: '-1',
      cParity: 'N/A (charged)',
      gParity: 'N/A'
    },
    decayModes: 'Many modes (D⁰ + X common)',
    lifetime: '1.64 × 10⁻¹² s',
    discovered: '1983 (CLEO)',
    desc: 'Contains a bottom antiquark. B-factories study these mesons to probe CP violation and CKM matrix elements.',
    color: 'bg-teal-800',
    glow: 'shadow-teal-700/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'upsilon',
    symbol: 'Υ',
    name: 'Upsilon',
    type: 'meson',
    composition: 'bb̄',
    charge: '0',
    spin: '1',
    mass: '9460.3 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    quantumNumbers: {
      baryonNumber: '0',
      isospin: '0',
      isospinZ: '0',
      strangeness: '0',
      charm: '0',
      bottomness: '0',
      parity: '-1',
      cParity: '-1',
      gParity: '-1'
    },
    decayModes: 'Υ → hadrons (82%) | Υ → τ⁺τ⁻ (2.6%)',
    width: '54.0 keV (very narrow)',
    discovered: '1977 (Fermilab)',
    desc: 'Bottomonium state. Led to the discovery of the Bottom quark.',
    color: 'bg-teal-900',
    glow: 'shadow-teal-800/50',
    textColor: 'text-teal-200'
  }
];

interface QuantumNumbers {
  [key: string]: string | undefined;
}

interface CKMTransition {
  target: string;
  label: string;
  strength: string;
}

interface Particle {
  id: string;
  symbol: string;
  antiSymbol?: string;
  name: string;
  antiName?: string;
  type: string;
  generation?: number | null;
  composition?: string;
  charge: string;
  antiCharge?: string;
  spin: string;
  mass: string;
  interactions: string[];
  quantumNumbers: QuantumNumbers;
  antiQuantumNumbers?: QuantumNumbers;
  ckmTransitions?: {
    favored: CKMTransition;
    suppressed: CKMTransition;
    rare: CKMTransition;
  };
  isSelfAntiparticle?: boolean;
  coupling?: { label: string; value: string; detail: string };
  decayModes?: string;
  lifetime?: string;
  width?: string;
  magneticMoment?: string;
  discovered?: string;
  desc: string;
  color: string;
  glow: string;
  textColor: string;
}

interface ParticleDetailProps {
  particle: Particle | null;
  onClose: () => void;
}

const quantumNumberLabels: { [key: string]: string } = {
  baryonNumber: 'Baryon Number (B)',
  leptonNumber: 'Lepton Number (L)',
  electronNumber: 'Electron Number (Le)',
  muonNumber: 'Muon Number (Lμ)',
  tauNumber: 'Tau Number (Lτ)',
  isospin: 'Isospin (I)',
  isospinZ: 'Isospin Z (I₃)',
  weakIsospin: 'Weak Isospin (T)',
  weakIsospinZ: 'Weak Isospin Z (T₃)',
  hypercharge: 'Hypercharge (Y)',
  strangeness: 'Strangeness (S)',
  charm: 'Charm (C)',
  bottomness: 'Bottomness (B\')',
  topness: 'Topness (T)',
  parity: 'Parity (P)',
  cParity: 'C-Parity (C)',
  gParity: 'G-Parity (G)',
  colorCharge: 'Color Charge'
};

const ParticleDetail = ({ particle, onClose }: ParticleDetailProps) => {
  const [showAnti, setShowAnti] = useState(false);

  useEffect(() => {
    setShowAnti(false);
  }, [particle?.id]);

  if (!particle) return null;

  const hasAntiparticle = particle.antiSymbol && particle.antiName && !particle.isSelfAntiparticle;
  const displaySymbol = showAnti && particle.antiSymbol ? particle.antiSymbol : particle.symbol;
  const displayName = showAnti && particle.antiName ? particle.antiName : particle.name;
  const displayCharge = showAnti && particle.antiCharge ? particle.antiCharge : particle.charge;
  const qn = showAnti && particle.antiQuantumNumbers ? particle.antiQuantumNumbers : particle.quantumNumbers;
  const relevantQuantumNumbers = Object.entries(qn).filter(([, value]) => value !== 'N/A' && value !== undefined);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl my-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 text-white rounded-full p-2 transition-colors z-20"
        >
          <X size={20} />
        </button>

        <div className={`h-24 ${particle.color} relative overflow-hidden flex items-center px-6 rounded-t-2xl`}>
          <div className="absolute -right-6 -top-6 text-8xl opacity-20 font-serif font-bold text-white select-none">
            {displaySymbol}
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
              {displayName}
              <span className="text-xs font-normal opacity-80 px-2 py-1 bg-black/20 rounded-full border border-white/10 uppercase tracking-widest">
                {particle.type.replace('_', ' ')}
              </span>
            </h2>
            {particle.discovered && (
              <p className="text-white/70 text-sm mt-1">Discovered: {particle.discovered}</p>
            )}
          </div>
          {hasAntiparticle && (
            <button
              onClick={() => setShowAnti(!showAnti)}
              className={`ml-4 px-3 py-2 rounded-lg text-sm font-medium transition-all ${showAnti
                  ? 'bg-white/20 text-white border border-white/30'
                  : 'bg-black/20 text-white/80 border border-white/10 hover:bg-black/30'
                }`}
            >
              {showAnti ? 'View Particle' : 'View Antiparticle'}
            </button>
          )}
          {particle.isSelfAntiparticle && (
            <span className="ml-4 px-3 py-2 rounded-lg text-xs font-medium bg-black/20 text-white/60 border border-white/10">
              Own Antiparticle
            </span>
          )}
        </div>

        <div className="p-6 space-y-6 text-slate-300">
          <div>
            <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-3 font-semibold">Basic Properties</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                <div className="text-slate-400 text-xs uppercase mb-1">Mass</div>
                <div className="text-lg font-mono text-white">{particle.mass}</div>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                <div className="text-slate-400 text-xs uppercase mb-1">Charge</div>
                <div className="text-lg font-mono text-white">{displayCharge} e</div>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                <div className="text-slate-400 text-xs uppercase mb-1">Spin</div>
                <div className="text-lg font-mono text-white">{particle.spin} ħ</div>
              </div>
              <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700">
                {particle.composition ? (
                  <>
                    <div className="text-slate-400 text-xs uppercase mb-1">Quarks</div>
                    <div className="text-lg font-mono text-white">{particle.composition}</div>
                  </>
                ) : (
                  <>
                    <div className="text-slate-400 text-xs uppercase mb-1">Generation</div>
                    <div className="text-lg font-mono text-white">{particle.generation || '—'}</div>
                  </>
                )}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-3 font-semibold">Quantum Numbers</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {relevantQuantumNumbers.map(([key, value]) => (
                <div key={key} className="bg-slate-800/30 px-3 py-2 rounded-lg border border-slate-700/50 flex justify-between items-center">
                  <span className="text-slate-400 text-xs">{quantumNumberLabels[key] || key}</span>
                  <span className="text-white font-mono text-sm">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-3 font-semibold">Interactions</h3>
              <div className="flex flex-wrap gap-2">
                {particle.interactions.map(force => {
                  const forceColors: { [key: string]: string } = {
                    'Strong': 'bg-red-500/20 border-red-500/40 text-red-300',
                    'Weak': 'bg-blue-500/20 border-blue-500/40 text-blue-300',
                    'Electromagnetic': 'bg-yellow-500/20 border-yellow-500/40 text-yellow-300',
                    'Gravity': 'bg-purple-500/20 border-purple-500/40 text-purple-300',
                    'Yukawa': 'bg-green-500/20 border-green-500/40 text-green-300'
                  };
                  return (
                    <span key={force} className={`px-3 py-1 rounded-full text-xs font-medium border ${forceColors[force] || 'bg-slate-700 border-slate-600 text-slate-300'}`}>
                      {force}
                    </span>
                  );
                })}
              </div>
            </div>

            {particle.coupling && (
              <div>
                <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-3 font-semibold">Coupling</h3>
                <div className="bg-indigo-900/20 p-3 rounded-lg border border-indigo-500/30">
                  <div className="text-indigo-200 text-sm">{particle.coupling.label}</div>
                  <div className="text-xl font-bold text-white font-mono">{particle.coupling.value}</div>
                  <div className="text-xs text-indigo-300/70 mt-1">{particle.coupling.detail}</div>
                </div>
              </div>
            )}
          </div>

          {particle.ckmTransitions && (
            <div>
              <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-3 font-semibold">
                Weak Decay Transitions (CKM Matrix)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-green-900/20 p-3 rounded-lg border border-green-500/30">
                  <div className="text-green-300 text-xs uppercase mb-1 font-semibold">Favored</div>
                  <div className="text-white font-mono text-lg">{particle.ckmTransitions.favored.label}</div>
                  <div className="text-green-200/70 text-xs mt-1">{particle.ckmTransitions.favored.strength}</div>
                </div>
                <div className="bg-yellow-900/20 p-3 rounded-lg border border-yellow-500/30">
                  <div className="text-yellow-300 text-xs uppercase mb-1 font-semibold">Cabibbo Suppressed</div>
                  <div className="text-white font-mono text-lg">{particle.ckmTransitions.suppressed.label}</div>
                  <div className="text-yellow-200/70 text-xs mt-1">{particle.ckmTransitions.suppressed.strength}</div>
                </div>
                <div className="bg-red-900/20 p-3 rounded-lg border border-red-500/30">
                  <div className="text-red-300 text-xs uppercase mb-1 font-semibold">Doubly Suppressed</div>
                  <div className="text-white font-mono text-lg">{particle.ckmTransitions.rare.label}</div>
                  <div className="text-red-200/70 text-xs mt-1">{particle.ckmTransitions.rare.strength}</div>
                </div>
              </div>
            </div>
          )}

          {(particle.decayModes || particle.lifetime || particle.width || particle.magneticMoment) && (
            <div>
              <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-3 font-semibold">Decay & Lifetime</h3>
              <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50 space-y-2">
                {particle.decayModes && (
                  <div>
                    <span className="text-slate-400 text-xs">Decay Modes: </span>
                    <span className="text-white text-sm font-mono">{particle.decayModes}</span>
                  </div>
                )}
                {particle.lifetime && (
                  <div>
                    <span className="text-slate-400 text-xs">Lifetime: </span>
                    <span className="text-white text-sm font-mono">{particle.lifetime}</span>
                  </div>
                )}
                {particle.width && (
                  <div>
                    <span className="text-slate-400 text-xs">Decay Width: </span>
                    <span className="text-white text-sm font-mono">{particle.width}</span>
                  </div>
                )}
                {particle.magneticMoment && (
                  <div>
                    <span className="text-slate-400 text-xs">Magnetic Moment: </span>
                    <span className="text-white text-sm font-mono">{particle.magneticMoment}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-3 font-semibold">Description</h3>
            <div className="bg-slate-800/30 p-4 rounded-lg border border-slate-700/50">
              <p className="leading-relaxed text-slate-200">{particle.desc}</p>

              <div className="mt-4 pt-4 border-t border-slate-700/50 flex flex-wrap gap-3">
                {particle.type === 'quark' && (
                  <div className="flex items-center gap-2 text-fuchsia-300 text-sm">
                    <Atom size={16} />
                    <span>Subject to Color Confinement</span>
                  </div>
                )}
                {particle.type === 'gauge_boson' && (
                  <div className="flex items-center gap-2 text-rose-300 text-sm">
                    <Zap size={16} />
                    <span>Force Mediator</span>
                  </div>
                )}
                {particle.type === 'scalar_boson' && (
                  <div className="flex items-center gap-2 text-amber-300 text-sm">
                    <Activity size={16} />
                    <span>Symmetry Breaker</span>
                  </div>
                )}
                {particle.composition && (
                  <div className="flex items-center gap-2 text-blue-300 text-sm">
                    <Hexagon size={16} />
                    <span>Composite Hadron</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ParticleCardProps {
  particle: Particle;
  onClick: (particle: Particle) => void;
}

const ParticleCard = ({ particle, onClick }: ParticleCardProps) => {
  return (
    <button
      onClick={() => onClick(particle)}
      className={`
        group relative w-full h-32 rounded-lg p-3 text-left transition-all duration-300
        hover:scale-105 hover:z-10 cursor-pointer
        flex flex-col justify-between border border-white/5
        ${particle.color} bg-opacity-20 hover:bg-opacity-30
        backdrop-blur-sm
      `}
    >
      <div className={`absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${particle.glow} shadow-lg`} />

      <div className="relative z-10 flex justify-between items-start">
        <span className={`text-3xl font-bold font-serif ${particle.textColor} drop-shadow-md`}>
          {particle.symbol}
        </span>
        <span className={`text-xs font-mono opacity-60 ${particle.textColor}`}>
          {particle.mass.split(' ')[0]}
        </span>
      </div>

      <div className="relative z-10">
        <div className={`text-xs uppercase tracking-wider font-semibold opacity-70 ${particle.textColor}`}>
          {particle.name}
        </div>
        <div className="flex justify-between mt-1 text-[10px] opacity-60 font-mono text-white">
          <span>Q: {particle.charge}</span>
          <span>S: {particle.spin}</span>
        </div>
      </div>
    </button>
  );
};

interface Props {
  onBack: () => void;
}

export default function StandardModelLibrary({ onBack }: Props) {
  const [selectedParticle, setSelectedParticle] = useState<Particle | null>(null);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(0);

  const pages = [
    { id: 'elementary', title: 'Standard Model', subtitle: 'Elementary Particles' },
    { id: 'baryons', title: 'Baryons', subtitle: 'Composite Fermions (qqq)' },
    { id: 'mesons', title: 'Mesons', subtitle: 'Composite Bosons (qq̄)' }
  ];

  const handleNextPage = () => {
    setPage((prev) => (prev + 1) % pages.length);
  };

  const handlePrevPage = () => {
    setPage((prev) => (prev - 1 + pages.length) % pages.length);
  };

  const gridLayoutElementary = [
    ['up', 'charm', 'top', 'gluon', 'higgs'],
    ['down', 'strange', 'bottom', 'photon', null],
    ['electron_neutrino', 'muon_neutrino', 'tau_neutrino', 'z_boson', null],
    ['electron', 'muon', 'tau', 'w_boson', null]
  ];

  const getElementaryParticle = (id: string) => elementaryParticles.find(p => p.id === id);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-fuchsia-500/30 overflow-hidden relative">
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors mr-2"
            >
              <ArrowLeft size={20} className="text-white" />
            </button>
            <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/20">
              <Layers size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">{pages[page].title}</h1>
              <p className="text-xs text-slate-400">{pages[page].subtitle}</p>
            </div>
          </div>

          {page === 0 && (
            <div className="flex gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
              {['all', 'fermions', 'bosons'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${filter === f
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    } capitalize`}
                >
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <button
        onClick={handlePrevPage}
        className="absolute left-0 top-1/2 -translate-y-1/2 p-4 text-slate-700 hover:text-white transition-colors duration-300 z-30 opacity-50 hover:opacity-100 hover:bg-gradient-to-r from-black/50 to-transparent h-full flex items-center"
      >
        <ChevronLeft size={48} strokeWidth={1} />
      </button>

      <button
        onClick={handleNextPage}
        className="absolute right-0 top-1/2 -translate-y-1/2 p-4 text-slate-700 hover:text-white transition-colors duration-300 z-30 opacity-50 hover:opacity-100 hover:bg-gradient-to-l from-black/50 to-transparent h-full flex items-center"
      >
        <ChevronRight size={48} strokeWidth={1} />
      </button>

      <main className="max-w-6xl mx-auto px-6 py-12 min-h-[80vh] flex flex-col items-center justify-start">
        <div className="w-full" key={page}>
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
            <h2 className="text-3xl font-light text-white">
              {page === 0 ? "The Ingredients of the Universe" : page === 1 ? "Heavy Matter" : "The Interaction Carriers"}
            </h2>
            <p className="text-slate-400 leading-relaxed">
              {page === 0 && "An interactive exploration of the fundamental constituents of matter and the forces that govern them."}
              {page === 1 && "Baryons are composite hadrons made of three quarks (qqq). They make up the bulk of visible matter."}
              {page === 2 && "Mesons are hadronic subatomic particles composed of one quark and one antiquark (qq̄)."}
            </p>
          </div>

          {page === 0 && (
            <div className="overflow-x-auto pb-4">
              <div className="min-w-[800px] flex flex-col gap-4 mx-auto w-full max-w-5xl">
                <div className="grid grid-cols-5 gap-4 px-2 mb-2">
                  <div className="text-center text-xs uppercase tracking-widest text-slate-500 font-semibold">Generation I</div>
                  <div className="text-center text-xs uppercase tracking-widest text-slate-500 font-semibold">Generation II</div>
                  <div className="text-center text-xs uppercase tracking-widest text-slate-500 font-semibold">Generation III</div>
                  <div className="text-center text-xs uppercase tracking-widest text-slate-500 font-semibold">Gauge Bosons</div>
                  <div className="text-center text-xs uppercase tracking-widest text-slate-500 font-semibold">Scalar Bosons</div>
                </div>

                {gridLayoutElementary.map((row, rowIndex) => (
                  <div key={rowIndex} className="grid grid-cols-5 gap-4">
                    {row.map((particleId, colIndex) => {
                      if (!particleId) return <div key={colIndex} className="bg-transparent" />;

                      const p = getElementaryParticle(particleId);
                      if (!p) return <div key={colIndex} className="bg-transparent" />;

                      const isFermion = p.type === 'quark' || p.type === 'lepton';
                      const isBoson = p.type.includes('boson');
                      let dim = false;
                      if (filter === 'fermions' && !isFermion) dim = true;
                      if (filter === 'bosons' && !isBoson) dim = true;

                      return (
                        <div key={particleId} className={`transition-opacity duration-500 ${dim ? 'opacity-20 blur-[2px] grayscale' : 'opacity-100'}`}>
                          <ParticleCard
                            particle={p}
                            onClick={setSelectedParticle}
                          />
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="mt-12 flex justify-center gap-8 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-fuchsia-600 rounded-full shadow-[0_0_10px_rgba(192,38,211,0.5)]"></div>
                  <span className="text-slate-300">Quarks</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-emerald-600 rounded-full shadow-[0_0_10px_rgba(5,150,105,0.5)]"></div>
                  <span className="text-slate-300">Leptons</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-rose-600 rounded-full shadow-[0_0_10px_rgba(225,29,72,0.5)]"></div>
                  <span className="text-slate-300">Gauge Bosons</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
                  <span className="text-slate-300">Scalar Bosons</span>
                </div>
              </div>
            </div>
          )}

          {page === 1 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {baryons.map(b => (
                <ParticleCard key={b.id} particle={b} onClick={setSelectedParticle} />
              ))}
            </div>
          )}

          {page === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {mesons.map(m => (
                <ParticleCard key={m.id} particle={m} onClick={setSelectedParticle} />
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-slate-800 pt-8 mt-12 text-center text-slate-500 text-sm w-full max-w-5xl">
          <p>Standard Model Visualization • Designed for theoretical physics enthusiasts</p>
          <p className="mt-2 font-mono text-xs opacity-50">Page {page + 1} of 3</p>
        </div>
      </main>

      <ParticleDetail
        particle={selectedParticle}
        onClose={() => setSelectedParticle(null)}
      />
    </div>
  );
}