import React, { useState } from 'react';
import { CertificateData } from '../types';
import { Search, CheckCircle, Info } from 'lucide-react';
import confetti from 'canvas-confetti';
import { motion } from 'motion/react';
import { Reveal } from './ui/Reveal';
import { WordReveal } from './motion/MotionPrimitives';

interface CertificateSectionProps {
  certificates: CertificateData[];
  onVerifyCode?: (code: string) => void;
}

export const CertificateSection: React.FC<CertificateSectionProps> = ({
  certificates,
}) => {
  const [searchCode, setSearchCode] = useState('');
  const [verifiedResult, setVerifiedResult] = useState<CertificateData | null | 'not_found'>(null);

  const handleVerifySearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = searchCode.trim();
    if (!cleaned) return;

    const found = certificates.find(
      (c) =>
        c.verificationCode.toLowerCase() === cleaned.toLowerCase() ||
        c.id.toLowerCase() === cleaned.toLowerCase()
    );

    if (found) {
      setVerifiedResult(found);
      confetti({ particleCount: 45, spread: 58, origin: { y: 0.6 } });
    } else {
      setVerifiedResult('not_found');
    }
  };

  return (
    <section id="certificate" className="py-10 md:py-14 bg-slate-50">
      <div className="max-w-[1160px] mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-6 md:mb-8">
          <Reveal direction="down" immediate>
            <p className="text-xs font-semibold text-indigo-600 mb-2">
              Certificate Record Lookup
            </p>
          </Reveal>
          <WordReveal
            text="Check a certificate ID."
            as="h2"
            immediate
            className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-3 justify-center"
          />
          <Reveal direction="up" immediate delay={0.12}>
            <p className="text-sm text-slate-600">
              Look up internship completion records by certificate verification ID.
            </p>
          </Reveal>
        </div>

        {/* Honest Data-Source Notice */}
        <Reveal direction="fade" immediate delay={0.16} className="max-w-lg mx-auto mb-5">
          <div className="flex items-start gap-2.5 rounded-xl bg-amber-50/90 border border-amber-200/80 px-4 py-3 text-xs text-amber-900 leading-relaxed">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" aria-hidden="true" />
            <p>
              <strong>Local directory mode:</strong> This lookup checks sample and locally saved
              records stored in your browser. It is not connected to a centralized online
              verification registry yet.
            </p>
          </div>
        </Reveal>

        {/* Verification Search Bar */}
        <Reveal direction="up" immediate delay={0.2} className="max-w-md mx-auto">
          <form onSubmit={handleVerifySearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <label htmlFor="cert-search-input" className="sr-only">
                Certificate verification ID
              </label>
              <input
                id="cert-search-input"
                type="text"
                placeholder="Enter Certificate ID (e.g. AXT-2026-JFS-0142)"
                value={searchCode}
                onChange={(e) => setSearchCode(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-200 focus:border-indigo-600 rounded-xl text-xs text-slate-900 placeholder-slate-400 outline-none shadow-xs"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              Look Up
            </button>
          </form>

          {verifiedResult === 'not_found' && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: 1, x: [0, -6, 6, -4, 4, 0] }}
              transition={{ duration: 0.4 }}
              className="mt-3 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs text-center font-medium shadow-xs"
            >
              No matching record found in the local directory. Please check the ID and try again.
            </motion.div>
          )}

          {verifiedResult && verifiedResult !== 'not_found' && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-4 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-slate-800 space-y-2 text-left shadow-sm"
            >
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                <CheckCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Matching Record Found (Local Directory)</span>
              </div>
              <div className="text-xs space-y-1 pt-2 text-slate-700 border-t border-emerald-200/80">
                <p><span className="font-semibold">Candidate Name:</span> {verifiedResult.studentName}</p>
                <p><span className="font-semibold">Domain Track:</span> {verifiedResult.domainTitle}</p>
                <p>
                  <span className="font-semibold">Record ID:</span>{' '}
                  <code className="bg-emerald-100 text-emerald-900 px-1.5 py-0.5 rounded font-mono">
                    {verifiedResult.verificationCode}
                  </code>
                </p>
                <p><span className="font-semibold">Issue Date:</span> {verifiedResult.issuedAt}</p>
                <p>
                  <span className="font-semibold">Status:</span>{' '}
                  <span className="text-emerald-800 font-semibold">Matched in browser record store</span>
                </p>
              </div>
            </motion.div>
          )}
        </Reveal>
      </div>
    </section>
  );
};
