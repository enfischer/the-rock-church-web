'use client';

import React, { useState } from 'react';
import { Heart, ShieldCheck, CheckCircle2, Lock, ArrowRight } from 'lucide-react';
import { churchData } from '@/lib/data';

export default function GivePage() {
  const [amount, setAmount] = useState('100');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [fund, setFund] = useState('General Mission Fund');
  const [submitted, setSubmitted] = useState(false);

  const presetAmounts = ['25', '50', '100', '250', '500'];

  return (
    <div className="bg-rock-page py-12 sm:py-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-compass-teal text-xs font-black uppercase tracking-widest bg-compass-teal/10 px-3.5 py-1 rounded-full">
            Generosity & Mission
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-compass-navy mt-4">
            Support the Mission of The Rock
          </h1>
          <p className="text-slate-600 mt-4 text-base sm:text-lg">
            Your generous partnership helps bring the unshakable hope of Jesus Christ to families and individuals searching for a solid foundation across Eau Claire and the Chippewa Valley.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-start">
          
          {/* Giving Widget */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-bold text-compass-navy">Digital Giving Portal</h2>
              <span className="flex items-center gap-1 text-xs text-emerald-600 font-bold bg-emerald-50 px-2.5 py-1 rounded-full">
                <Lock className="w-3.5 h-3.5" /> 256-Bit SSL Encrypted
              </span>
            </div>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="text-xl font-bold text-emerald-900">Thank You for Your Generosity!</h3>
                <p className="text-sm text-emerald-700">
                  Your mission gift of <strong>${amount} ({frequency})</strong> to the <em>{fund}</em> directly impacts local outreach.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-bold text-emerald-800 underline uppercase"
                >
                  Give another gift
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-6"
              >
                {/* Frequency Toggle */}
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setFrequency('one-time')}
                    className={`py-2 text-xs font-bold rounded-lg transition-all ${
                      frequency === 'one-time'
                        ? 'bg-white text-compass-navy shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Give One-Time
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('monthly')}
                    className={`py-2 text-xs font-bold rounded-lg transition-all ${
                      frequency === 'monthly'
                        ? 'bg-white text-compass-navy shadow-sm'
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    Give Monthly (Recurring)
                  </button>
                </div>

                {/* Preset Amounts */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Select Gift Amount
                  </label>
                  <div className="grid grid-cols-5 gap-2 mb-3">
                    {presetAmounts.map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setAmount(val)}
                        className={`py-2.5 rounded-xl text-sm font-bold border transition-all ${
                          amount === val
                            ? 'bg-compass-navy text-white border-compass-navy shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        ${val}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <span className="absolute left-4 top-3 text-slate-400 font-bold">$</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Other amount"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-compass-teal"
                    />
                  </div>
                </div>

                {/* Fund Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Designate Fund
                  </label>
                  <select
                    value={fund}
                    onChange={(e) => setFund(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-compass-teal"
                  >
                    <option value="General Mission Fund">General Mission Fund (Operations & Outreach)</option>
                    <option value="The Rock Launch & Equipment Fund">The Rock Launch & Equipment Fund</option>
                    <option value="Local Community Benevolence & Relief">Local Community Benevolence & Relief</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-black py-4 rounded-xl shadow-lg hover:opacity-95 transition-all text-base flex items-center justify-center gap-2"
                >
                  <Heart className="w-5 h-5 fill-current" />
                  Proceed to Secure Giving (${amount})
                </button>
              </form>
            )}
          </div>

          {/* Giving Assurance & Mail Option */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md space-y-4">
              <h3 className="text-lg font-bold text-compass-navy flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-compass-teal" /> Tax-Deductible & Accountable
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The Rock Lutheran Church is a recognized 501(c)(3) mission congregation through the Wisconsin Evangelical Lutheran Synod. All contributions are 100% tax-deductible.
              </p>
              <ul className="space-y-2 text-xs text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-compass-teal" /> Annual giving statements provided
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-compass-teal" /> Strict financial accountability & audits
                </li>
              </ul>
            </div>

            <div className="bg-compass-navy text-white rounded-3xl p-8 shadow-xl space-y-3">
              <h4 className="font-bold text-base text-compass-cyan">Prefer to Give by Mail?</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Checks can be made payable to <strong>The Rock Lutheran Church</strong> and mailed to:
              </p>
              <div className="p-3 bg-white/5 rounded-xl text-xs font-mono text-slate-200 border border-white/10">
                The Rock Lutheran Church<br />
                Attn: Financial Stewardship<br />
                {churchData.address.street}<br />
                {churchData.address.city}, {churchData.address.state} {churchData.address.zip}
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
