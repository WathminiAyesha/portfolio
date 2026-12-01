import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Send, 
  FileCheck, 
  Repeat, 
  Bug, 
  Compass, 
  Play, 
  Copy, 
  Check, 
  Terminal, 
  Code2, 
  Sparkles, 
  Activity, 
  Clock, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { qaPhilosophy, qaFocusAreas, sampleApiTestCases } from '../../data/qaData';
import type { TestCaseItem, QAFocusArea } from '../../types';

const focusIcons: Record<string, React.ReactNode> = {
  CheckCircle2: <CheckCircle2 className="w-5 h-5 text-rose-soft" />,
  Send: <Send className="w-5 h-5 text-rose-soft" />,
  FileCheck: <FileCheck className="w-5 h-5 text-rose-soft" />,
  Repeat: <Repeat className="w-5 h-5 text-rose-soft" />,
  Bug: <Bug className="w-5 h-5 text-rose-soft" />,
  Compass: <Compass className="w-5 h-5 text-rose-soft" />,
};

const methodColors: Record<string, { bg: string; text: string; border: string }> = {
  GET: { bg: 'bg-emerald-950/80', text: 'text-emerald-300', border: 'border-emerald-700/60' },
  POST: { bg: 'bg-amber-950/80', text: 'text-amber-300', border: 'border-amber-700/60' },
  PUT: { bg: 'bg-blue-950/80', text: 'text-blue-300', border: 'border-blue-700/60' },
  DELETE: { bg: 'bg-rose-950/80', text: 'text-rose-300', border: 'border-rose-700/60' },
};

export const QAShowcase: React.FC = () => {
  const [selectedTestCase, setSelectedTestCase] = useState<TestCaseItem>(sampleApiTestCases[0]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [testRunSuccess, setTestRunSuccess] = useState<boolean | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const handleRunSimulation = () => {
    setIsRunning(true);
    setTestRunSuccess(null);
    setTimeout(() => {
      setIsRunning(false);
      setTestRunSuccess(true);
    }, 600);
  };

  const handleCopyCode = () => {
    if (selectedTestCase) {
      navigator.clipboard.writeText(selectedTestCase.assertionSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="qa" className="py-24 relative bg-charcoal-900/60 border-t border-maroon-900/40 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[36rem] h-[36rem] bg-maroon-900/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[32rem] h-[32rem] bg-plum/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Quality Engineering & Verification"
          title="Quality Assurance Showcase"
          subtitle="A disciplined, authentic approach to software quality — validating requirements, catching edge-case regressions, and verifying API contracts."
        />

        {/* QA Philosophy Banner */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-charcoal-850 via-maroon-950/60 to-charcoal-850 border border-maroon-700/60 shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-maroon-900/80 text-rose-soft border border-maroon-700/70">
                <ShieldCheck className="w-4 h-4 text-rose-dusty" />
                <span>Testing Philosophy</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-warm-50 leading-snug">
                "{qaPhilosophy.headline}"
              </h3>
              <p className="text-sm text-rose-soft/85 font-sans leading-relaxed">
                {qaPhilosophy.subheading}
              </p>
            </div>

            <div className="flex-shrink-0 grid grid-cols-2 gap-3 text-center sm:text-left">
              <div className="p-3.5 rounded-2xl bg-charcoal-900/90 border border-maroon-800/60">
                <span className="block text-2xl font-bold text-rose-soft font-mono">100%</span>
                <span className="text-[11px] font-mono text-rose-soft/70 uppercase">Requirements Traced</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-charcoal-900/90 border border-maroon-800/60">
                <span className="block text-2xl font-bold text-emerald-400 font-mono">REST</span>
                <span className="text-[11px] font-mono text-rose-soft/70 uppercase">Postman Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Core QA Competencies */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-maroon-900/60">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-warm-50">
                Core Quality Assurance Competencies
              </h3>
              <p className="text-xs sm:text-sm font-sans text-rose-soft/70 mt-0.5">
                Methodologies applied across university software systems and collaborative capstone projects.
              </p>
            </div>
            <span className="text-xs font-mono text-rose-dusty hidden sm:inline-block">
              6 Disciplines
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qaFocusAreas.map((area: QAFocusArea, idx: number) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-charcoal-850 border border-maroon-800/50 hover:border-rose-dusty/60 shadow-sm hover:shadow-maroon-sm transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-maroon-900/60 border border-maroon-700/60 group-hover:bg-maroon-800 transition-colors">
                      {focusIcons[area.iconName] || <ShieldCheck className="w-5 h-5 text-rose-soft" />}
                    </div>
                    <h4 className="text-base font-bold font-serif text-warm-50 group-hover:text-rose-soft transition-colors">
                      {area.title}
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-rose-soft/80 font-sans leading-relaxed">
                    {area.description}
                  </p>

                  <div className="p-3 rounded-xl bg-charcoal-900/70 border border-maroon-900/70 text-xs text-rose-dusty/90 font-mono leading-relaxed">
                    <span className="text-[10px] uppercase text-rose-soft/60 block font-semibold mb-0.5">Focus Principle:</span>
                    {area.metricsOrNotes}
                  </div>
                </div>

                <div className="mt-5 pt-3.5 border-t border-maroon-900/60 flex flex-wrap gap-1.5">
                  {area.skills.map((skill: string, sIdx: number) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-charcoal-950 text-rose-soft/80 border border-maroon-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive API Testing Console & Assertion Inspector */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-maroon-900/60">
            <div>
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-rose-dusty" />
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-warm-50">
                  Interactive API Test Suite Inspector
                </h3>
              </div>
              <p className="text-xs sm:text-sm font-sans text-rose-soft/70 mt-1">
                Representative Postman collections & assertion scripts written for the V-MAS vehicle service backend.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>5/5 Scenarios Passing</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left list of test cases */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-rose-soft/70 font-semibold block px-1">
                Select Test Scenario:
              </span>

              {sampleApiTestCases.map((tc: TestCaseItem) => {
                const isSelected = selectedTestCase.id === tc.id;
                const mColor = methodColors[tc.method] || methodColors.GET;

                return (
                  <button
                    key={tc.id}
                    onClick={() => {
                      setSelectedTestCase(tc);
                      setTestRunSuccess(null);
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 group flex items-start gap-3.5 ${
                      isSelected
                        ? 'bg-charcoal-850 border-rose-dusty/80 shadow-maroon-sm'
                        : 'bg-charcoal-850/60 border-maroon-900/70 hover:bg-charcoal-850 hover:border-maroon-700'
                    }`}
                  >
                    <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold border flex-shrink-0 ${mColor.bg} ${mColor.text} ${mColor.border}`}>
                      {tc.method}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold text-warm-100 group-hover:text-rose-soft transition-colors truncate">
                          {tc.id}
                        </span>
                        <span className="text-[10px] font-mono text-rose-soft/60">
                          {tc.testType}
                        </span>
                      </div>
                      <p className="text-xs font-serif font-bold text-warm-50 truncate mt-0.5">
                        {tc.title}
                      </p>
                      <p className="text-[11px] font-mono text-rose-soft/60 truncate mt-1">
                        {tc.endpoint}
                      </p>
                    </div>

                    <ArrowRight className={`w-4 h-4 flex-shrink-0 mt-2 transition-transform ${
                      isSelected ? 'text-rose-dusty translate-x-1' : 'text-rose-soft/30 group-hover:text-rose-soft/60'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Right test case detail & interactive execution console */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-charcoal-900 border border-maroon-800/80 shadow-2xl overflow-hidden flex flex-col">
                
                {/* Console Header Bar */}
                <div className="px-6 py-4 bg-charcoal-950 border-b border-maroon-900/80 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border ${methodColors[selectedTestCase.method].bg} ${methodColors[selectedTestCase.method].text} ${methodColors[selectedTestCase.method].border}`}>
                      {selectedTestCase.method}
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-warm-100 font-semibold break-all">
                      {selectedTestCase.endpoint}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-charcoal-850 text-rose-soft border border-maroon-900 flex items-center gap-1.5">
                      <Clock className="w-3 h-3 text-rose-dusty" />
                      <span>{selectedTestCase.responseTiming}</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-emerald-950/80 text-emerald-300 border border-emerald-800 font-bold">
                      Expected {selectedTestCase.expectedStatus}
                    </span>
                  </div>
                </div>

                {/* Scenario Description */}
                <div className="p-6 bg-charcoal-850/80 border-b border-maroon-900/60 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base sm:text-lg font-bold font-serif text-warm-50">
                      {selectedTestCase.title}
                    </h4>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-maroon-950 text-rose-soft border border-maroon-800">
                      {selectedTestCase.testType}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-rose-soft/85 font-sans leading-relaxed">
                    {selectedTestCase.description}
                  </p>
                </div>

                {/* Postman Assertion Script Box */}
                <div className="p-6 space-y-3 bg-charcoal-950/90">
                  <div className="flex items-center justify-between text-xs font-mono text-rose-soft/70">
                    <span className="flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-rose-dusty" />
                      <span>Postman Assertion Script (JavaScript / Chai Assertion)</span>
                    </span>
                    <button
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 text-xs text-rose-dusty hover:text-white transition-colors"
                      title="Copy script"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy Script'}</span>
                    </button>
                  </div>

                  <div className="relative rounded-2xl bg-charcoal-950 border border-maroon-900/80 p-4 font-mono text-xs sm:text-sm text-rose-soft/90 overflow-x-auto shadow-inner leading-relaxed">
                    <pre className="text-warm-100">
                      <code>{selectedTestCase.assertionSnippet}</code>
                    </pre>
                  </div>
                </div>

                {/* Simulation Controller & Output */}
                <div className="p-6 bg-charcoal-900 border-t border-maroon-900/80 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs font-mono text-rose-soft/70 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-rose-dusty" />
                    <span>Status: {testRunSuccess ? 'Execution complete — All assertions verified' : 'Ready to verify'}</span>
                  </div>

                  <button
                    onClick={handleRunSimulation}
                    disabled={isRunning}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-xs sm:text-sm tracking-wide bg-gradient-to-r from-maroon-900 via-maroon-800 to-wine text-white border border-maroon-600 shadow-maroon hover:shadow-maroon-lg transition-all disabled:opacity-50"
                  >
                    {isRunning ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Running Assertions...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 text-rose-soft fill-current" />
                        <span>Simulate Test Execution</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Simulated Success Output Toast */}
                {testRunSuccess && (
                  <div className="px-6 py-3.5 bg-emerald-950/60 border-t border-emerald-800/80 flex items-center justify-between gap-3 text-xs font-mono animate-fadeIn">
                    <div className="flex items-center gap-2 text-emerald-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>PASS — HTTP {selectedTestCase.expectedStatus} received in {selectedTestCase.responseTiming}. 2/2 tests passed.</span>
                    </div>
                    <span className="text-[10px] text-emerald-400/80">0 failures</span>
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

