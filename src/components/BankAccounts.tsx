"use client";

import { useEffect, useRef, useState } from "react";

const banks = [
  {
    name: "مصرف الراجحي",
    logo: "/social/alrajhi-logo.svg",
    className: "rajhi",
    accounts: [
      { name: "العام", iban: "SA8680000103608010548002" },
      { name: "الوالدين", iban: "SA6380000103608010548028" },
      { name: "الطفل", iban: "SA4180000103608010548036" },
      { name: "الصدقة الجارية", iban: "SA4180000103608010548036" },
    ],
  },
  {
    name: "البنك الأهلي السعودي",
    logo: "/social/snb-logo.svg",
    className: "snb",
    accounts: [{ name: "العام", iban: "SA9010000001600000760107" }],
  },
];

export default function BankAccounts() {
  const [copied, setCopied] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !sectionRef.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(sectionRef.current);
    setReady(true);
    return () => observer.disconnect();
  }, []);

  async function copyIban(iban: string, key: string) {
    try {
      await navigator.clipboard.writeText(iban);
      setCopied(key);
      window.setTimeout(() => setCopied((current) => current === key ? null : current), 2200);
    } catch {
      setCopied(null);
    }
  }

  return <div ref={sectionRef} className={`bank-accounts${ready ? " is-ready" : ""}${visible ? " is-visible" : ""}`} aria-labelledby="bank-accounts-title">
    <div className="bank-accounts-heading">
      <div><span className="bank-accounts-eyebrow">طرق المساهمة</span><h2 id="bank-accounts-title">الحسابات البنكية</h2></div>
      <p>حسابات لمجالات دعم مختلفة، متاحة للنسخ مباشرة.</p>
    </div>
    <div className="bank-groups">
      {banks.map((bank) => <div className={`bank-group bank-group-${bank.className}`} key={bank.className}>
        <div className="bank-group-heading"><img className="bank-logo" src={bank.logo} alt="" /><h3>{bank.name}</h3></div>
        <div className="bank-account-grid">
          {bank.accounts.map((account) => {
            const key = `${bank.className}-${account.name}`;
            const isCopied = copied === key;
            return <div className="bank-account" key={key}>
              <span className="bank-account-name">{account.name}</span>
              <span className="bank-account-iban" dir="ltr">{account.iban}</span>
              <button className={`bank-copy${isCopied ? " is-copied" : ""}`} type="button" onClick={() => copyIban(account.iban, key)} aria-label={`نسخ آيبان حساب ${account.name} في ${bank.name}`}>
                {isCopied ? <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg> : <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="8" y="8" width="11" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" /><path d="M16 8V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>}
                <span>{isCopied ? "تم النسخ" : "نسخ"}</span>
              </button>
            </div>;
          })}
        </div>
      </div>)}
    </div>
    <span className="sr-only" role="status" aria-live="polite">{copied ? "تم نسخ رقم الآيبان" : ""}</span>
  </div>;
}
