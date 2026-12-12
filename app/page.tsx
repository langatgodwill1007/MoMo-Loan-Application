
"use client";

import { useState } from "react";
import {
  Wallet,
  ShieldCheck,
  Clock,
  ArrowRight,
  Smartphone
} from "lucide-react";

export default function Home() {
  const [amount, setAmount] = useState(1000);
  const [months, setMonths] = useState(3);
  const [phone, setPhone] = useState("");
  const [fullName, setFullName] = useState("");

  const interestRate = 0.10;
  const interest = amount * interestRate * months;
  const total = amount + interest;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!fullName.trim() || !phone.trim()) {
      alert("Please complete all required fields.");
      return;
    }

    alert("Your application form is ready for secure submission. Backend integration is not yet configured.");
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b px-6 py-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Wallet className="text-green-600" size={30} />
            <span className="font-bold text-xl text-slate-900">
              MoMo Loans
            </span>
          </div>
          <span className="text-sm text-green-700 font-semibold">
            Loan Application
          </span>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-green-700 font-bold text-sm">
            SIMPLE LOAN APPLICATION
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-5 leading-tight">
            Financial support, made simple.
          </h1>

          <p className="text-slate-600 mt-5 leading-7">
            Explore the available loan options, calculate your
            estimated repayment and submit an application.
            Approval is subject to eligibility and verification.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex gap-3 items-center">
              <ShieldCheck className="text-green-600" />
              <span>Secure application process</span>
            </div>
            <div className="flex gap-3 items-center">
              <Clock className="text-green-600" />
              <span>Clear repayment information</span>
            </div>
            <div className="flex gap-3 items-center">
              <Smartphone className="text-green-600" />
              <span>Mobile-friendly application</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-7">
          <h2 className="text-2xl font-bold text-slate-900">
            Apply for a Loan
          </h2>

          <p className="text-slate-500 text-sm mt-2">
            Complete the application details below.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="block font-semibold text-sm mb-2">
                Loan amount
              </label>
              <select
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full border rounded-lg p-3"
              >
                {[500, 1000, 2000, 3000, 5000, 10000].map((value) => (
                  <option key={value} value={value}>
                    K {value.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-sm mb-2">
                Repayment period
              </label>
              <select
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="w-full border rounded-lg p-3"
              >
                {[1, 2, 3, 4, 5, 6].map((value) => (
                  <option key={value} value={value}>
                    {value} month{value > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-green-50 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Principal</span>
                <span>K {amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Estimated interest</span>
                <span>K {interest.toLocaleString()}</span>
              </div>
              <div className="border-t border-green-200 pt-3 flex justify-between font-bold">
                <span>Total repayment</span>
                <span>K {total.toLocaleString()}</span>
              </div>
              <p className="text-xs text-slate-500">
                Illustrative estimate only. Final terms must be disclosed
                and agreed before any loan is issued.
              </p>
            </div>

            <div>
              <label className="block font-semibold text-sm mb-2">
                Full name
              </label>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <div>
              <label className="block font-semibold text-sm mb-2">
                Mobile money phone number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                className="w-full border rounded-lg p-3"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-bold p-4 rounded-lg flex justify-center items-center gap-2"
            >
              Submit Application
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </section>

      <footer className="text-center text-sm text-slate-500 py-8">
        MoMo Loans | Loan terms and provider identity must be verified.
      </footer>
    </main>
  );
}
