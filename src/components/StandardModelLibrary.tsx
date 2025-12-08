// src/components/StandardModelLibrary.tsx

import { useState } from 'react';
import { X, Atom, Zap, Activity, Link, ChevronRight, ChevronLeft, Hexagon, Layers, ArrowLeft } from 'lucide-react';

const elementaryParticles = [
  {
    id: 'up',
    symbol: 'u',
    name: 'Up Quark',
    type: 'quark',
    generation: 1,
    charge: '+2/3',
    spin: '1/2',
    mass: '2.2 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 1.26 × 10⁻⁵', detail: 'Coupling to Higgs field' },
    desc: 'The lightest of all quarks. Along with the down quark, it forms the protons and neutrons of atomic nuclei.',
    color: 'bg-fuchsia-600',
    glow: 'shadow-fuchsia-500/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'down',
    symbol: 'd',
    name: 'Down Quark',
    type: 'quark',
    generation: 1,
    charge: '-1/3',
    spin: '1/2',
    mass: '4.7 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 2.70 × 10⁻⁵', detail: 'Coupling to Higgs field' },
    desc: ' Slightly heavier than the up quark. It is the second constituent of nucleons (protons/neutrons).',
    color: 'bg-fuchsia-600',
    glow: 'shadow-fuchsia-500/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'charm',
    symbol: 'c',
    name: 'Charm Quark',
    type: 'quark',
    generation: 2,
    charge: '+2/3',
    spin: '1/2',
    mass: '1.27 GeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 7.3 × 10⁻³', detail: 'Coupling to Higgs field' },
    desc: 'Much heavier than the first generation quarks. Discovered in 1974 during the "November Revolution" of particle physics.',
    color: 'bg-fuchsia-700',
    glow: 'shadow-fuchsia-600/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'strange',
    symbol: 's',
    name: 'Strange Quark',
    type: 'quark',
    generation: 2,
    charge: '-1/3',
    spin: '1/2',
    mass: '96 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 5.5 × 10⁻⁴', detail: 'Coupling to Higgs field' },
    desc: 'Found in Kaons. The first quark to introduce the property of "strangeness", necessitating a new quantum number.',
    color: 'bg-fuchsia-700',
    glow: 'shadow-fuchsia-600/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'top',
    symbol: 't',
    name: 'Top Quark',
    type: 'quark',
    generation: 3,
    charge: '+2/3',
    spin: '1/2',
    mass: '173 GeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 0.99', detail: 'Near unity - heaviest particle' },
    desc: 'The most massive of all elementary particles. It decays so rapidly via the weak force that it cannot hadronize.',
    color: 'bg-fuchsia-800',
    glow: 'shadow-fuchsia-700/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'bottom',
    symbol: 'b',
    name: 'Bottom Quark',
    type: 'quark',
    generation: 3,
    charge: '-1/3',
    spin: '1/2',
    mass: '4.18 GeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 0.024', detail: 'Coupling to Higgs field' },
    desc: 'Implies the existence of the top quark upon discovery. Vital for CP violation studies in B-meson decays.',
    color: 'bg-fuchsia-800',
    glow: 'shadow-fuchsia-700/50',
    textColor: 'text-fuchsia-200'
  },
  {
    id: 'electron_neutrino',
    symbol: 'νe',
    name: 'Electron Neutrino',
    type: 'lepton',
    generation: 1,
    charge: '0',
    spin: '1/2',
    mass: '< 1.1 eV/c²',
    interactions: ['Weak', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '< 10⁻¹¹', detail: 'Extremely weak (Dirac mass assumption)' },
    desc: 'Emitted during beta decay. Has an incredibly small non-zero mass and interacts only via the weak force.',
    color: 'bg-emerald-600',
    glow: 'shadow-emerald-500/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'electron',
    symbol: 'e',
    name: 'Electron',
    type: 'lepton',
    generation: 1,
    charge: '-1',
    spin: '1/2',
    mass: '0.511 MeV/c²',
    interactions: ['Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 2.9 × 10⁻⁶', detail: 'Sets atomic scale size' },
    desc: 'The familiar carrier of electricity and chemical bonding. A stable lepton acting as the point particle prototype.',
    color: 'bg-emerald-600',
    glow: 'shadow-emerald-500/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'muon_neutrino',
    symbol: 'νμ',
    name: 'Muon Neutrino',
    type: 'lepton',
    generation: 2,
    charge: '0',
    spin: '1/2',
    mass: '< 0.17 MeV/c²',
    interactions: ['Weak', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: 'Very Small', detail: 'Neutrino mass mechanism debated' },
    desc: 'Associated with muon interactions. Confirmed distinct from the electron neutrino in 1962.',
    color: 'bg-emerald-700',
    glow: 'shadow-emerald-600/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'muon',
    symbol: 'μ',
    name: 'Muon',
    type: 'lepton',
    generation: 2,
    charge: '-1',
    spin: '1/2',
    mass: '105.7 MeV/c²',
    interactions: ['Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 6.0 × 10⁻⁴', detail: 'Coupling to Higgs field' },
    desc: 'Similar to an electron but ~200x heavier. Unstable, decaying into an electron and neutrinos. "Who ordered that?" - Rabi.',
    color: 'bg-emerald-700',
    glow: 'shadow-emerald-600/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'tau_neutrino',
    symbol: 'ντ',
    name: 'Tau Neutrino',
    type: 'lepton',
    generation: 3,
    charge: '0',
    spin: '1/2',
    mass: '< 18.2 MeV/c²',
    interactions: ['Weak', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: 'Very Small', detail: 'Neutrino mass mechanism debated' },
    desc: 'The last lepton to be discovered (2000). Associated with the heavy Tau lepton.',
    color: 'bg-emerald-800',
    glow: 'shadow-emerald-700/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'tau',
    symbol: 'τ',
    name: 'Tau',
    type: 'lepton',
    generation: 3,
    charge: '-1',
    spin: '1/2',
    mass: '1.777 GeV/c²',
    interactions: ['Weak', 'Electromagnetic', 'Gravity'],
    coupling: { label: 'Yukawa (y)', value: '≈ 0.01', detail: 'Coupling to Higgs field' },
    desc: 'The heaviest lepton, massive enough to decay into hadrons (quarks/mesons), unlike electrons or muons.',
    color: 'bg-emerald-800',
    glow: 'shadow-emerald-700/50',
    textColor: 'text-emerald-200'
  },
  {
    id: 'gluon',
    symbol: 'g',
    name: 'Gluon',
    type: 'gauge_boson',
    generation: null,
    charge: '0',
    spin: '1',
    mass: '0',
    interactions: ['Strong'],
    coupling: { label: 'Strong (αₛ)', value: '≈ 0.118', detail: 'At Z-boson mass scale' },
    desc: 'The gauge boson of QCD. It carries color charge itself, leading to confinement and asymptotic freedom.',
    color: 'bg-rose-600',
    glow: 'shadow-rose-500/50',
    textColor: 'text-rose-200'
  },
  {
    id: 'photon',
    symbol: 'γ',
    name: 'Photon',
    type: 'gauge_boson',
    generation: null,
    charge: '0',
    spin: '1',
    mass: '0',
    interactions: ['Electromagnetic'],
    coupling: { label: 'EM (α)', value: '≈ 1/137', detail: 'Fine-structure constant' },
    desc: 'The quantum of the electromagnetic field. Massless, traveling at c. Responsible for EM forces and light.',
    color: 'bg-rose-600',
    glow: 'shadow-rose-500/50',
    textColor: 'text-rose-200'
  },
  {
    id: 'z_boson',
    symbol: 'Z',
    name: 'Z Boson',
    type: 'gauge_boson',
    generation: null,
    charge: '0',
    spin: '1',
    mass: '91.2 GeV/c²',
    interactions: ['Weak'],
    coupling: { label: 'Weak (α₂)', value: '≈ 0.034', detail: 'SU(2) Gauge Coupling' },
    desc: 'Neutral carrier of the weak force. Its discovery (along with W) confirmed the Electroweak unification.',
    color: 'bg-rose-600',
    glow: 'shadow-rose-500/50',
    textColor: 'text-rose-200'
  },
  {
    id: 'w_boson',
    symbol: 'W',
    name: 'W Boson',
    type: 'gauge_boson',
    generation: null,
    charge: '±1',
    spin: '1',
    mass: '80.4 GeV/c²',
    interactions: ['Weak'],
    coupling: { label: 'Weak (α₂)', value: '≈ 0.034', detail: 'SU(2) Gauge Coupling' },
    desc: 'Charged carrier of the weak force. Responsible for flavor changing interactions (e.g., Beta decay).',
    color: 'bg-rose-600',
    glow: 'shadow-rose-500/50',
    textColor: 'text-rose-200'
  },
  {
    id: 'higgs',
    symbol: 'H',
    name: 'Higgs Boson',
    type: 'scalar_boson',
    generation: null,
    charge: '0',
    spin: '0',
    mass: '125.1 GeV/c²',
    interactions: ['Weak', 'Gravity', 'Yukawa'],
    coupling: { label: 'Self (λ)', value: '≈ 0.13', detail: 'Higgs self-coupling' },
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
    coupling: { label: 'Magnetic (μ)', value: '2.79 μN', detail: 'Anomalous magnetic moment' },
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
    coupling: { label: 'Magnetic (μ)', value: '-1.91 μN', detail: 'Non-zero despite neutral charge' },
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
    coupling: { label: 'Lifetime', value: '2.6 × 10⁻¹⁰ s', detail: 'Decays via Weak force' },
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
    coupling: { label: 'Lifetime', value: '8.0 × 10⁻¹¹ s', detail: 'Decays via Weak force' },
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
    coupling: { label: 'Lifetime', value: '7.4 × 10⁻²⁰ s', detail: 'EM decay to Λγ' },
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
    coupling: { label: 'Lifetime', value: '1.5 × 10⁻¹⁰ s', detail: 'Decays via Weak force' },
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
    coupling: { label: 'Strangeness', value: 'S = -2', detail: 'Double strangeness' },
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
    coupling: { label: 'Lifetime', value: '1.6 × 10⁻¹⁰ s', detail: 'Cascade decay chain' },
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
    coupling: { label: 'Width', value: '≈ 117 MeV', detail: 'Very short-lived resonance' },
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
    mass: '1672 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    coupling: { label: 'Strangeness', value: 'S = -3', detail: 'Maximum strangeness' },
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
    coupling: { label: 'Lifetime', value: '2.0 × 10⁻¹³ s', detail: 'Charm quark decay' },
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
    coupling: { label: 'Lifetime', value: '1.5 × 10⁻¹² s', detail: 'Bottom quark decay' },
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
    composition: 'u d̄',
    charge: '+1',
    spin: '0',
    mass: '139.6 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    coupling: { label: 'Lifetime', value: '2.6 × 10⁻⁸ s', detail: 'Primary nuclear force carrier' },
    desc: 'The lightest hadron. Exchange of virtual pions explains the residual strong force binding nucleons.',
    color: 'bg-teal-600',
    glow: 'shadow-teal-500/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'kaon_plus',
    symbol: 'K⁺',
    name: 'Kaon',
    type: 'meson',
    composition: 'u s̄',
    charge: '+1',
    spin: '0',
    mass: '493.7 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    coupling: { label: 'CP Violation', value: 'Historic', detail: 'First observed in Kaon system' },
    desc: 'Contains a strange anti-quark. Kaon decay puzzles led to the discovery of Parity violation.',
    color: 'bg-teal-700',
    glow: 'shadow-teal-600/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'eta',
    symbol: 'η',
    name: 'Eta Meson',
    type: 'meson',
    composition: '(uū+dd̄-2ss̄)/√6',
    charge: '0',
    spin: '0',
    mass: '547.9 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    coupling: { label: 'Lifetime', value: '5.0 × 10⁻¹⁹ s', detail: 'EM decay dominant' },
    desc: 'A neutral meson that is a quantum superposition of quark-antiquark pairs. Decays primarily to photons.',
    color: 'bg-teal-700',
    glow: 'shadow-teal-600/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'j_psi',
    symbol: 'J/ψ',
    name: 'J/Psi',
    type: 'meson',
    composition: 'c c̄',
    charge: '0',
    spin: '1',
    mass: '3096.9 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    coupling: { label: 'Width', value: '93 keV', detail: 'Extremely narrow resonance' },
    desc: 'Charmonium state. Its discovery confirmed the existence of the Charm quark (November Revolution).',
    color: 'bg-teal-800',
    glow: 'shadow-teal-700/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'd_meson',
    symbol: 'D⁺',
    name: 'D Meson',
    type: 'meson',
    composition: 'c d̄',
    charge: '+1',
    spin: '0',
    mass: '1869.7 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    coupling: { label: 'Lifetime', value: '1.0 × 10⁻¹² s', detail: 'Charm quark decay' },
    desc: 'The lightest meson containing a charm quark. Important for studying charm physics and mixing phenomena.',
    color: 'bg-teal-800',
    glow: 'shadow-teal-700/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'b_meson',
    symbol: 'B⁺',
    name: 'B Meson',
    type: 'meson',
    composition: 'u b̄',
    charge: '+1',
    spin: '0',
    mass: '5279.3 MeV/c²',
    interactions: ['Strong', 'Weak', 'Electromagnetic'],
    coupling: { label: 'Lifetime', value: '1.6 × 10⁻¹² s', detail: 'Bottom quark decay' },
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
    composition: 'b b̄',
    charge: '0',
    spin: '1',
    mass: '9460 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    coupling: { label: 'Width', value: '54 keV', detail: 'Bottomonium ground state' },
    desc: 'Bottomonium state. Led to the discovery of the Bottom quark.',
    color: 'bg-teal-900',
    glow: 'shadow-teal-800/50',
    textColor: 'text-teal-200'
  },
  {
    id: 'rho',
    symbol: 'ρ⁺',
    name: 'Rho Meson',
    type: 'meson',
    composition: 'u d̄',
    charge: '+1',
    spin: '1',
    mass: '775 MeV/c²',
    interactions: ['Strong'],
    coupling: { label: 'Width', value: '≈ 149 MeV', detail: 'Decays almost instantly' },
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
    composition: 's s̄',
    charge: '0',
    spin: '1',
    mass: '1019.5 MeV/c²',
    interactions: ['Strong', 'Electromagnetic'],
    coupling: { label: 'Width', value: '4.3 MeV', detail: 'OZI-suppressed decay' },
    desc: 'A hidden-strangeness meson. Decays are suppressed by the OZI rule, giving it a relatively narrow width.',
    color: 'bg-teal-700',
    glow: 'shadow-teal-600/50',
    textColor: 'text-teal-200'
  }
];

interface Particle {
  id: string;
  symbol: string;
  name: string;
  type: string;
  generation?: number | null;
  composition?: string;
  charge: string;
  spin: string;
  mass: string;
  interactions: string[];
  coupling: { label: string; value: string; detail: string };
  desc: string;
  color: string;
  glow: string;
  textColor: string;
}

interface ParticleDetailProps {
  particle: Particle | null;
  onClose: () => void;
}

const ParticleDetail = ({ particle, onClose }: ParticleDetailProps) => {
  if (!particle) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
        <div className={`h-32 ${particle.color} relative overflow-hidden flex items-center justify-between px-8`}>
          <div className="absolute -right-10 -top-10 text-9xl opacity-20 font-serif font-bold text-white select-none">
            {particle.symbol}
          </div>
          <div>
            <h2 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
              {particle.name}
              <span className="text-sm font-normal opacity-80 px-2 py-1 bg-black/20 rounded-full border border-white/10 uppercase tracking-widest">
                {particle.type.replace('_', ' ')}
              </span>
            </h2>
            <p className="text-white/80 mt-1 font-mono">ID: {particle.id}</p>
          </div>
          <button
            onClick={onClose}
            className="bg-black/20 hover:bg-black/40 text-white rounded-full p-2 transition-colors z-10"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-300">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-2 font-semibold">Properties</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="text-slate-400 text-xs uppercase mb-1">Mass</div>
                  <div className="text-xl font-mono text-white">{particle.mass}</div>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="text-slate-400 text-xs uppercase mb-1">Charge</div>
                  <div className="text-xl font-mono text-white">{particle.charge} <span className="text-sm text-slate-500">e</span></div>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  <div className="text-slate-400 text-xs uppercase mb-1">Spin</div>
                  <div className="text-xl font-mono text-white">{particle.spin} <span className="text-sm text-slate-500">ħ</span></div>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                  {particle.composition ? (
                    <>
                      <div className="text-slate-400 text-xs uppercase mb-1">Quarks</div>
                      <div className="text-xl font-serif italic text-white">{particle.composition}</div>
                    </>
                  ) : (
                    <>
                      <div className="text-slate-400 text-xs uppercase mb-1">Gen</div>
                      <div className="text-xl font-mono text-white">{particle.generation || '-'}</div>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-2 font-semibold">
                {particle.composition ? 'Specific Data' : 'Coupling Constant'}
              </h3>
              <div className="bg-indigo-900/20 p-4 rounded-xl border border-indigo-500/30 flex items-start gap-3">
                <Link size={20} className="text-indigo-400 mt-1" />
                <div>
                  <div className="text-indigo-200 font-mono text-lg">{particle.coupling.label}</div>
                  <div className="text-2xl font-bold text-white font-mono my-1">{particle.coupling.value}</div>
                  <div className="text-xs text-indigo-300/70">{particle.coupling.detail}</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-2 font-semibold">Interactions</h3>
              <div className="flex flex-wrap gap-2">
                {particle.interactions.map(force => (
                  <span key={force} className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 border border-slate-600 text-slate-300">
                    {force}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col h-full">
            <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-2 font-semibold">Description</h3>
            <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700 flex-grow">
              <p className="leading-relaxed text-lg text-slate-200">
                {particle.desc}
              </p>

              {particle.type === 'quark' && (
                <div className="mt-6 pt-6 border-t border-slate-700/50">
                  <div className="flex items-center gap-2 text-fuchsia-300 text-sm">
                    <Atom size={16} />
                    <span>Subject to Color Confinement</span>
                  </div>
                </div>
              )}
              {particle.type === 'gauge_boson' && (
                <div className="mt-6 pt-6 border-t border-slate-700/50">
                  <div className="flex items-center gap-2 text-rose-300 text-sm">
                    <Zap size={16} />
                    <span>Force Mediator</span>
                  </div>
                </div>
              )}
              {particle.type === 'scalar_boson' && (
                <div className="mt-6 pt-6 border-t border-slate-700/50">
                  <div className="flex items-center gap-2 text-amber-300 text-sm">
                    <Activity size={16} />
                    <span>Symmetry Breaker</span>
                  </div>
                </div>
              )}
              {particle.composition && (
                <div className="mt-6 pt-6 border-t border-slate-700/50">
                  <div className="flex items-center gap-2 text-blue-300 text-sm">
                    <Hexagon size={16} />
                    <span>Composite State (Hadron)</span>
                  </div>
                </div>
              )}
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
    { id: 'mesons', title: 'Mesons', subtitle: 'Composite Bosons (q q̄)' }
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
              {page === 2 && "Mesons are hadronic subatomic particles composed of one quark and one antiquark (q q̄)."}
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